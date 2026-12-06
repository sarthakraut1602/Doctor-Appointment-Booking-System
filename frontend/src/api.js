const API = 'http://localhost:8080/api';
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || `Request failed (${response.status})`);
  return data;
}
export const api = {
  doctors: () => request('/doctors'),
  addDoctor: body => request('/doctors', { method: 'POST', body: JSON.stringify(body) }),
  updateDoctor: (id, body) => request(`/doctors/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteDoctor: id => request(`/doctors/${id}`, { method: 'DELETE' }),
  patients: () => request('/patients'),
  addPatient: body => request('/patients', { method: 'POST', body: JSON.stringify(body) }),
  appointments: () => request('/appointments'),
  book: body => request('/appointments', { method: 'POST', body: JSON.stringify(body) }),
  status: (id, status) => request(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  records: () => request('/medical-records'),
  addRecord: body => request('/medical-records', { method: 'POST', body: JSON.stringify(body) }),
  prescriptions: () => request('/prescriptions'),
  addPrescription: body => request('/prescriptions', { method: 'POST', body: JSON.stringify(body) }),
  payments: () => request('/payments'),
  invoice: appointmentId => request('/payments', { method: 'POST', body: JSON.stringify({ appointmentId }) }),
  schedules: () => request('/schedules'),
  addSchedule: body => request('/schedules', { method: 'POST', body: JSON.stringify(body) })
};
