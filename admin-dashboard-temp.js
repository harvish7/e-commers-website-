

// Admin Dashboard UI
(function initAdminDashboard() {
  const adminDashboardBtn = document.getElementById('adminDashboardBtn');
  const adminDashboard = document.getElementById('adminDashboard');
  const closeAdminDashboard = document.getElementById('closeAdminDashboard');
  const customerTableContainer = document.getElementById('customerTableContainer');
  const loginTableContainer = document.getElementById('loginTableContainer');
  const refreshCustomers = document.getElementById('refreshCustomers');
  const refreshLogins = document.getElementById('refreshLogins');

  async function fetchCustomerData() {
    customerTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);"><p>Loading customer data...</p></div>';
    try {
      const response = await fetch(API_ENDPOINTS.customer);
      if (!response.ok) throw new Error('Failed to fetch customers');
      const customers = await response.json();
      
      if (customers.length === 0) {
        customerTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);"><p>No customer records found.</p></div>';
        return;
      }

      const table = `
        <table style="width: 100%; border-collapse: collapse; background: var(--panel); border-radius: 12px; overflow: hidden;">
          <thead>
            <tr style="background: rgba(46,204,113,0.1); border-bottom: 2px solid rgba(46,204,113,0.3);">
              <th style="padding: 12px; text-align: left; color: var(--primary);">ID</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Name</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Mobile</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Email</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Address</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">City</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Pincode</th>
            </tr>
          </thead>
          <tbody>
            ${customers.map((c, idx) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); ${idx % 2 === 0 ? 'background: rgba(255,255,255,0.02);' : ''}">
                <td style="padding: 12px; color: var(--muted);">${c.id || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${c.cusName || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${c.mobileNo || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${c.email || '-'}</td>
                <td style="padding: 12px; color: var(--text); max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${c.address || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${c.city || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${c.pincode || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      customerTableContainer.innerHTML = table;
    } catch (error) {
      console.error('Error fetching customers:', error);
      customerTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--danger);"><p>❌ Failed to load customer data. Please check if the backend is running.</p></div>';
    }
  }

  async function fetchLoginData() {
    loginTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);"><p>Loading login data...</p></div>';
    try {
      const response = await fetch(API_ENDPOINTS.authLogins);
      if (!response.ok) throw new Error('Failed to fetch login records');
      const logins = await response.json();
      
      if (logins.length === 0) {
        loginTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);"><p>No login records found.</p></div>';
        return;
      }

      const table = `
        <table style="width: 100%; border-collapse: collapse; background: var(--panel); border-radius: 12px; overflow: hidden;">
          <thead>
            <tr style="background: rgba(46,204,113,0.1); border-bottom: 2px solid rgba(46,204,113,0.3);">
              <th style="padding: 12px; text-align: left; color: var(--primary);">ID</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Email</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Password</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Created At</th>
              <th style="padding: 12px; text-align: left; color: var(--primary);">Last Login</th>
            </tr>
          </thead>
          <tbody>
            ${logins.map((login, idx) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); ${idx % 2 === 0 ? 'background: rgba(255,255,255,0.02);' : ''}">
                <td style="padding: 12px; color: var(--muted);">${login.id || '-'}</td>
                <td style="padding: 12px; color: var(--text);">${login.email || '-'}</td>
                <td style="padding: 12px; color: var(--text); font-family: monospace;">${login.password || '-'}</td>
                <td style="padding: 12px; color: var(--text); font-size: 13px;">${login.createdAt ? new Date(login.createdAt).toLocaleString() : '-'}</td>
                <td style="padding: 12px; color: var(--text); font-size: 13px;">${login.lastLoginAt ? new Date(login.lastLoginAt).toLocaleString() : '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      loginTableContainer.innerHTML = table;
    } catch (error) {
      console.error('Error fetching login data:', error);
      loginTableContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--danger);"><p>❌ Failed to load login data. Please check if the backend is running.</p></div>';
    }
  }

  function openDashboard() {
    adminDashboard.classList.add('active');
    fetchCustomerData();
    fetchLoginData();
  }

  if (adminDashboardBtn) {
    adminDashboardBtn.addEventListener('click', openDashboard);
  }

  if (closeAdminDashboard) {
    closeAdminDashboard.addEventListener('click', () => {
      adminDashboard.classList.remove('active');
    });
  }

  if (refreshCustomers) {
    refreshCustomers.addEventListener('click', fetchCustomerData);
  }

  if (refreshLogins) {
    refreshLogins.addEventListener('click', fetchLoginData);
  }
})();
