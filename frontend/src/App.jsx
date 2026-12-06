import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api';

const roles = ['Patient', 'Doctor', 'Admin', 'Receptionist'];
const menus = {
  Patient: ['Dashboard', 'Find Doctors', 'My Appointments', 'Medical Records', 'Prescriptions'],
  Doctor: ['Dashboard', 'My Appointments', 'Patient History', 'Consultation Notes', 'Prescriptions'],
  Admin: ['Dashboard', 'Manage Doctors', 'Schedules', 'Appointments', 'Fees & Reports', 'Database Tables'],
  Receptionist: ['Dashboard', 'Appointments', 'Generate Invoice']
};
const money = n => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const today = () => new Date().toISOString().slice(0, 10);

export default function App() {
  const [role, setRole] = useState('Patient');
  const [page, setPage] = useState('Dashboard');
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: 'Demo Patient', email: 'patient@carepoint.demo' });
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [popup, setPopup] = useState(null);

  function showPopup(title, message, onConfirm = null) {
    setPopup({ title, message, onConfirm });
  }

  function closePopup() {
    setPopup(null);
  }
  const [search, setSearch] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  async function refresh() {
    // Load each resource separately: a problem in payments or schedules
    // should not stop the doctor directory from loading from MySQL.
    const jobs = [
      ['doctors', api.doctors, setDoctors],
      ['patients', api.patients, setPatients],
      ['appointments', api.appointments, setAppointments],
      ['medical records', api.records, setRecords],
      ['prescriptions', api.prescriptions, setPrescriptions],
      ['payments', api.payments, setPayments],
      ['schedules', api.schedules, setSchedules]
    ];
    const failures = [];
    await Promise.all(jobs.map(async ([label, load, setter]) => {
      try { setter(await load()); }
      catch (e) { failures.push(`${label}: ${e.message}`); }
    }));
    setError(failures.length
      ? `Some data could not be loaded (${failures.join('; ')}). Check Spring Boot and MySQL.`
      : '');
  }
  useEffect(() => { refresh(); }, []);
  const myAppointments = appointments.filter(a => a.patient?.name === user.name);
  const visibleDoctors = useMemo(() => doctors.filter(d =>
    `${d.name} ${d.specialization}`.toLowerCase().includes(search.toLowerCase())), [doctors, search]);

  function login(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const chosenRole = f.get('role');
    const email = f.get('email');
    const password = f.get('password');
    const demo = {
      Patient: ['patient@carepoint.demo','patient123','Demo Patient'],
      Doctor: ['doctor@carepoint.demo','doctor123','Dr. Aditi Kulkarni'],
      Admin: ['admin@carepoint.demo','admin123','Clinic Admin'],
      Receptionist: ['reception@carepoint.demo','frontdesk123','Front Desk']
    }[chosenRole];
    if (email !== demo[0] || password !== demo[1]) { setError('Incorrect demo credentials for selected role.'); return; }
    setRole(chosenRole); setUser({ name: demo[2], email }); setPage('Dashboard'); setLoggedIn(true); setError('');
  }

  async function run(action, success) {
    try { await action(); await refresh(); setNotice(''); showPopup('Success', success); setError(''); }
    catch (e) { setError(e.message); }
  }

  function bookForm(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    run(() => api.book({
      patientName: f.get('patientName'), patientPhone: f.get('phone'),
      doctorId: Number(selectedDoctor.id), appointmentDate: f.get('date'),
      appointmentTime: f.get('time'), reason: f.get('reason')
    }), 'Appointment request submitted.');
    setSelectedDoctor(null);
  }

  async function saveDoctor(e) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const body = { name:f.get('name'), specialization:f.get('specialization'), fee:Number(f.get('fee')),
      phone:f.get('phone'), photoUrl:f.get('photoUrl'), availableSlots:f.get('slots') };
    await run(() => api.addDoctor(body), 'Doctor added successfully.');
    e.currentTarget.reset();
  }
  async function addRecord(e) {
    e.preventDefault(); const f=new FormData(e.currentTarget);
    await run(() => api.addRecord({ patientId:Number(f.get('patientId')), recordDate:f.get('date'), note:f.get('note') }), 'Consultation note saved.');
    e.currentTarget.reset();
  }
  async function addPrescription(e) {
    e.preventDefault(); const f=new FormData(e.currentTarget);
    await run(() => api.addPrescription({ patientId:Number(f.get('patientId')), prescriptionDate:f.get('date'), medicine:f.get('medicine') }), 'Prescription saved.');
    e.currentTarget.reset();
  }
  async function addSchedule(e) {
    e.preventDefault(); const f=new FormData(e.currentTarget);
    await run(() => api.addSchedule({ doctorId:Number(f.get('doctorId')), scheduleDate:f.get('date'), availableSlots:f.get('slots') }), 'Schedule saved.');
    e.currentTarget.reset();
  }

  const heading = (kicker, title, sub, action=null) => <div className="welcome"><div><span className="eyebrow">{kicker}</span><h1>{title}</h1><p>{sub}</p></div>{action}</div>;
  const stat = (label, value, icon, onClick) => (
    <button
      type="button"
      className={`stat ${onClick ? 'statClickable' : ''}`}
      onClick={onClick}
      title={onClick ? `Open ${label}` : undefined}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        width: '100%',
        textAlign: 'left',
        color: 'inherit',
        font: 'inherit'
      }}
    >
      <div><small>{label}</small><strong>{value}</strong></div>
      <span className="statIcon">{icon}</span>
    </button>
  );
  const statusClass = s => `status ${String(s).toLowerCase()}`;
  const patientOptions = patients.map(p => <option key={p.id} value={p.id}>{p.name} (#{p.id})</option>);

  function appointmentTable(list, actions=false) {
    if (!list.length) return <div className="empty">No appointments to display yet.</div>;
    return <div className="tablewrap"><table><thead><tr><th>Patient</th><th>Doctor</th><th>Date & time</th><th>Reason</th><th>Status</th>{actions && <th>Actions</th>}</tr></thead>
      <tbody>{list.map(a=><tr key={a.id}><td><b>{a.patient?.name}</b><small>{a.patient?.phone}</small></td><td>{a.doctor?.name}</td><td>{a.appointmentDate}<small>{a.appointmentTime}</small></td><td>{a.reason || '—'}</td><td><span className={statusClass(a.status)}>{a.status}</span></td>
      {actions && <td className="actions">{['Confirmed','Completed','Cancelled'].map(s=><button key={s} className="mini" onClick={()=>run(()=>api.status(a.id,s),`Appointment ${s.toLowerCase()}.`)}>{s}</button>)}</td>}</tr>)}</tbody></table></div>;
  }

  function doctorCards(list) {
    return <div className="doctorGrid">{list.map(d=><article className="doctorCard" key={d.id}>
      <img src={d.photoUrl || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=480'} alt={d.name}/>
      <h3>{d.name}</h3><p>{d.specialization}</p><div className="fee">{money(d.fee)} <small>/ consultation</small></div>
      <small className="muted">Available: {d.availableSlots}</small>
      {role==='Patient' && <button className="btn full" onClick={()=>setSelectedDoctor(d)}>Book appointment</button>}
      {role==='Admin' && <button className="btn danger full" onClick={()=>run(()=>api.deleteDoctor(d.id),'Doctor deleted.')}>Delete doctor</button>}
    </article>)}</div>;
  }

  function content() {
    if (role==='Patient') {
      if (page==='Find Doctors') return <>{heading('SPECIALIST DIRECTORY','Find your doctor','Choose a specialist and book a time slot.')}<input className="search" placeholder="Search doctor or specialization..." value={search} onChange={e=>setSearch(e.target.value)}/>{doctorCards(visibleDoctors)}</>;
      if (page==='My Appointments') return <>{heading('YOUR CARE','My appointments','Review your bookings and status.')}<section className="panel">{appointmentTable(myAppointments)}</section></>;
      if (page==='Medical Records') return <>{heading('HEALTH HISTORY','Medical records','Consultation notes recorded by your doctor.')}<section className="panel">{records.filter(r=>r.patient?.name===user.name).map(r=><p key={r.id}><b>{r.recordDate}</b> — {r.note}</p>)}</section></>;
      if (page==='Prescriptions') return <>{heading('YOUR MEDICATION','Prescriptions','View prescriptions issued to you.')}<section className="panel">{prescriptions.filter(r=>r.patient?.name===user.name).map(r=><p key={r.id}><b>{r.prescriptionDate}</b> — {r.medicine}</p>)}</section></>;
      return <>{heading('PATIENT PORTAL',`Good to see you, ${user.name}`,'Manage your healthcare in one place.',<button className="btn" onClick={()=>{setPage('Find Doctors');showPopup('Book appointment','Choose one of the available doctors to continue booking.');}}>＋ Book appointment</button>)}<div className="stats">
        {stat('My appointments', myAppointments.length, '▤', () => { setPage('My Appointments'); showPopup('My appointments', `You have ${myAppointments.length} appointment(s).`); })}
        {stat('Available doctors', doctors.length, '♙', () => { setPage('Find Doctors'); showPopup('Available doctors', `${doctors.length} doctor(s) are available.`); })}
        {stat('Prescriptions', prescriptions.filter(r=>r.patient?.name===user.name).length, '✚', () => { setPage('Prescriptions'); showPopup('Prescriptions', `You have ${prescriptions.filter(r=>r.patient?.name===user.name).length} prescription(s).`); })}
        {stat('Medical records', records.filter(r=>r.patient?.name===user.name).length, '♡', () => { setPage('Medical Records'); showPopup('Medical records', `You have ${records.filter(r=>r.patient?.name===user.name).length} medical record(s).`); })}
      </div><section className="panel"><h2>Recent appointments</h2>{appointmentTable(myAppointments.slice(-5).reverse())}</section>{doctorCards(doctors.slice(0,3))}</>;
    }
    if (role==='Doctor') {
      if (page==='Consultation Notes') return <>{heading('CLINICAL NOTES','Record a consultation','Add a note to a patient record.')}<section className="panel"><form onSubmit={addRecord}><label>Patient<select name="patientId" required>{patientOptions}</select></label><label>Date<input name="date" type="date" defaultValue={today()} required/></label><label>Consultation notes<textarea name="note" required/></label><button className="btn">Save notes</button></form></section></>;
      if (page==='Prescriptions') return <>{heading('MEDICATION','Create prescription','Record medicine and dosage instructions.')}<section className="panel"><form onSubmit={addPrescription}><label>Patient<select name="patientId" required>{patientOptions}</select></label><label>Date<input name="date" type="date" defaultValue={today()} required/></label><label>Medicine and dosage<textarea name="medicine" required/></label><button className="btn">Save prescription</button></form></section></>;
      const mine=appointments.filter(a=>a.doctor?.name==='Dr. Aditi Kulkarni');
      return <>{heading('DOCTOR PORTAL','Welcome, Doctor','Your consultation workspace.')}<div className="stats">{stat('Assigned appointments',mine.length,'▤')}{stat('Pending',mine.filter(a=>a.status==='Pending').length,'◷')}{stat('Records',records.length,'♡')}{stat('Prescriptions',prescriptions.length,'✚')}</div><section className="panel">{appointmentTable(page==='Patient History'?appointments:mine,true)}</section></>;
    }
    if (role==='Admin') {
      if (page==='Manage Doctors') return <>{heading('DIRECTORY CONTROL','Manage doctors','Add and maintain doctor details.')}<section className="panel"><form className="formgrid" onSubmit={saveDoctor}><label>Doctor name<input name="name" required/></label><label>Specialization<input name="specialization" required/></label><label>Fee<input name="fee" type="number" min="0" required/></label><label>Phone<input name="phone"/></label><label>Photo URL<input name="photoUrl"/></label><label>Slots<input name="slots" placeholder="09:00 AM, 11:00 AM" required/></label><button className="btn">Add doctor</button></form></section>{doctorCards(doctors)}</>;
      if (page==='Schedules') return <>{heading('SCHEDULING','Doctor schedules','Configure available appointment slots.')}<section className="panel"><form onSubmit={addSchedule}><label>Doctor<select name="doctorId">{doctors.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label><label>Date<input name="date" type="date" required/></label><label>Available slots<input name="slots" required placeholder="09:00 AM, 11:00 AM"/></label><button className="btn">Save schedule</button></form>{schedules.map(s=><p key={s.id}>{s.doctor?.name} — {s.scheduleDate}: {s.availableSlots}</p>)}</section></>;
      if (page==='Appointments') return <>{heading('BOOKING CONTROL','Manage appointments','Monitor and update appointment status.')}<section className="panel">{appointmentTable(appointments,true)}</section></>;
      if (page==='Fees & Reports') return <>{heading('FINANCE OVERVIEW','Fees & reports','Recorded payments and consultation invoices.')}<div className="stats">{stat('Appointments',appointments.length,'▤')}{stat('Completed',appointments.filter(a=>a.status==='Completed').length,'✓')}{stat('Payments',payments.length,'₹')}{stat('Total amount',money(payments.reduce((s,p)=>s+Number(p.amount),0)),'₹')}</div><section className="panel">{payments.map(p=><p key={p.id}>{p.invoiceNumber} — {p.appointment?.patient?.name} — {money(p.amount)}</p>)}</section></>;
      if (page==='Database Tables') return <>{heading('SYSTEM STRUCTURE','Database tables','MySQL entities used by this application.')}<section className="panel"><div className="schema">{['doctors','patients','appointments','medical_records','prescriptions','doctor_schedules','payments'].map(t=><span key={t}>{t}</span>)}</div></section></>;
      return <>{heading('ADMIN CONTROL CENTER','Clinic overview','Manage doctors, patients, appointments and payments.')}<div className="stats">{stat('Doctors',doctors.length,'♙')}{stat('Appointments',appointments.length,'▤')}{stat('Patients',patients.length,'♡')}{stat('Payments',payments.length,'₹')}</div><section className="panel"><h2>Recent appointments</h2>{appointmentTable(appointments.slice(-5).reverse(),true)}</section></>;
    }
    if (page==='Generate Invoice') return <>{heading('BILLING','Generate invoice','Create an invoice for a confirmed or completed appointment.')}<section className="panel"><label>Select appointment<select id="invoiceAppt">{appointments.filter(a=>['Confirmed','Completed'].includes(a.status)).map(a=><option key={a.id} value={a.id}>{a.patient?.name} — {a.doctor?.name} — {money(a.fee)}</option>)}</select></label><button className="btn" onClick={()=>{const id=Number(document.getElementById('invoiceAppt')?.value);if(id)run(()=>api.invoice(id),'Invoice/payment record generated.')}}>Generate invoice</button>{payments.map(p=><p key={p.id}>{p.invoiceNumber} — {money(p.amount)}</p>)}</section></>;
    return <>{heading('FRONT DESK','Appointment desk','Confirm bookings and prepare invoices.')}<div className="stats">{stat('Total bookings',appointments.length,'▤')}{stat('Pending',appointments.filter(a=>a.status==='Pending').length,'◷')}{stat('Confirmed',appointments.filter(a=>a.status==='Confirmed').length,'✓')}{stat('Invoices',payments.length,'₹')}</div><section className="panel">{appointmentTable(appointments,true)}</section></>;
  }

  if (!loggedIn) return <div className="auth"><div className="authIntro"><div className="brand"><span className="logo">✚</span><b>Doctor Appointment Booking System</b></div><span className="eyebrow">WELCOME TO BETTER HEALTHCARE</span><h1>Expert care.<br/><em>One easy booking.</em></h1><p>Find trusted specialists, check appointment slots and manage your healthcare journey.</p><div className="features"><span>✓ Easy appointment booking</span><span>✓ Qualified specialists</span><span>✓ Digital health records</span></div></div><form className="loginCard" onSubmit={login}><span className="eyebrow">WELCOME BACK</span><h2>Sign in</h2><p className="muted">Use a demo account to open a workspace.</p><label>Login as<select name="role">{roles.map(r=><option key={r}>{r}</option>)}</select></label><label>Email<input name="email" type="email" defaultValue="patient@carepoint.demo" required/></label><label>Password<input name="password" type="password" defaultValue="patient123" required/></label>{error && <p className="error">{error}</p>}<button className="btn full">Log in</button><div className="hint"><b>Demo credentials</b><br/>Patient: patient@carepoint.demo / patient123<br/>Doctor: doctor@carepoint.demo / doctor123<br/>Admin: admin@carepoint.demo / admin123<br/>Receptionist: reception@carepoint.demo / frontdesk123</div><small className="muted">Demo-only role selection.</small></form></div>;

  return <div className="app"><aside className="sidebar"><div className="brand"><span className="logo">✚</span><b>Doctor Appointment Booking System</b></div><div className="roleBox"><small>WORKSPACE ROLE</small><select value={role} onChange={e=>{setRole(e.target.value);setPage('Dashboard')}}>{roles.map(r=><option key={r}>{r}</option>)}</select></div><small className="navTitle">WORKSPACE</small><nav>{menus[role].map(m=><button key={m} className={page===m?'active':''} onClick={()=>setPage(m)}>{m}</button>)}</nav><small className="sideFoot">Doctor Appointment Booking System</small></aside><main className="main"><header className="topbar"><span>Workspace / <b>{page}</b></span><div>{user.name} <button className="logout" onClick={() => showPopup(
        'Log out',
        'Are you sure you want to log out of your account?',
        () => { setLoggedIn(false); setPage('Dashboard'); }
      )}>Log out</button></div></header><div className="content">{error && <div className="alert error">{error}</div>}{notice && <div className="alert success">{notice}<button onClick={()=>setNotice('')}>×</button></div>}{content()}</div></main>
    {popup && (
      <div
        className="modalBack"
        onClick={closePopup}
        style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15, 35, 55, 0.55)', padding: 20 }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-title"
          className="modal"
          onClick={e => e.stopPropagation()}
          style={{ width: 'min(420px, 100%)', background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}
        >
          <h2 id="popup-title">{popup.title}</h2>
          <p>{popup.message}</p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 24 }}>
            {popup.onConfirm && (
              <button type="button" className="mini" onClick={closePopup}>Cancel</button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => {
                const action = popup.onConfirm;
                closePopup();
                if (action) action();
              }}
            >
              {popup.onConfirm ? 'Yes, log out' : 'OK'}
            </button>
          </div>
        </div>
      </div>
    )}
    {selectedDoctor && <div className="modalBack"><form className="modal" onSubmit={bookForm}><div className="modalHead"><h2>Book appointment with {selectedDoctor.name}</h2><button type="button" className="mini" onClick={()=>setSelectedDoctor(null)}>Close</button></div><label>Patient name<input name="patientName" defaultValue={user.name} required/></label><label>Phone number<input name="phone" required/></label><label>Appointment date<input name="date" type="date" min={today()} required/></label><label>Available time<select name="time">{(selectedDoctor.availableSlots||'').split(',').map(s=><option key={s}>{s.trim()}</option>)}</select></label><label>Reason for consultation<textarea name="reason"/></label><p className="notice">Consultation fee: <b>{money(selectedDoctor.fee)}</b>. Booking will be sent for confirmation.</p><button className="btn">Submit booking</button></form></div>}
  </div>;
}

