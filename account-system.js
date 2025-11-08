// Account Details Modal System
(function initAccountDetails() {
  const accountBtn = document.getElementById('accountBtn');
  const accountDetailsOverlay = document.getElementById('accountDetailsOverlay');
  const closeAccountDetails = document.getElementById('closeAccountDetails');
  const accountInfoForm = document.getElementById('accountInfoForm');
  const accountDisplayView = document.getElementById('accountDisplayView');
  const accountFormView = document.getElementById('accountFormView');
  const editAccountBtn = document.getElementById('editAccountBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  let currentCustomerData = null;

  // Close modal
  if (closeAccountDetails) {
    closeAccountDetails.addEventListener('click', () => {
      accountDetailsOverlay.classList.remove('active');
    });
  }


  // Show display view
  function showDisplayView(customerData) {
    // Reset the display view HTML first
    accountDisplayView.innerHTML = `
      <div style="background: var(--panel); border-radius: 12px; padding: 20px; margin-bottom: 16px;">
        <div style="display: grid; gap: 16px;">
          <div>
            <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">Full Name</label>
            <div id="displayName" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.cusName || '-'}</div>
          </div>
          <div>
            <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">Phone Number</label>
            <div id="displayPhone" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.mobileNo || '-'}</div>
          </div>
          <div>
            <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">Email</label>
            <div id="displayEmail" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.email || '-'}</div>
          </div>
          <div>
            <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">Delivery Address</label>
            <div id="displayAddress" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.address || '-'}</div>
          </div>
          <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
            <div>
              <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">City</label>
              <div id="displayCity" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.city || '-'}</div>
            </div>
            <div>
              <label style="display: block; color: var(--muted); font-size: 12px; margin-bottom: 4px;">Pincode</label>
              <div id="displayPincode" style="color: var(--text); font-weight: 500; font-size: 16px;">${customerData.pincode || '-'}</div>
            </div>
          </div>
        </div>
      </div>
      <button id="editAccountBtn" class="btn btn-primary" style="width: 100%;">
        ✏️ Edit Profile
      </button>
    `;
    
    // Re-attach the edit button event listener
    const editBtn = document.getElementById('editAccountBtn');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        showFormView(currentCustomerData);
      });
    }
    
    accountDisplayView.style.display = 'block';
    accountFormView.style.display = 'none';
    
    console.log('📋 Displaying profile:', customerData);
  }

  // Show form view
  function showFormView(customerData) {
    document.getElementById('customerName').value = customerData.cusName || '';
    document.getElementById('phoneNumber').value = customerData.mobileNo || '';
    document.getElementById('customerEmail').value = customerData.email || '';
    document.getElementById('deliveryAddress').value = customerData.address || '';
    document.getElementById('city').value = customerData.city || '';
    document.getElementById('pincode').value = customerData.pincode || '';
    
    accountDisplayView.style.display = 'none';
    accountFormView.style.display = 'block';
  }

  // Load and display customer information
  async function loadAccountInfo() {
    const email = getSignedInEmail();
    if (!email) {
      alert('❌ Please log in to view account information');
      return;
    }

    // Show loading state
    accountDisplayView.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);"><p>Loading profile...</p></div>';
    accountDisplayView.style.display = 'block';
    accountFormView.style.display = 'none';

    try {
      // Fetch customer data by email from database
      console.log('🔍 Fetching profile for email:', email);
      const response = await fetch(`${API_ENDPOINTS.customer}/email/${encodeURIComponent(email)}`);
      
      console.log('📡 Response status:', response.status);
      
      if (response.ok) {
        currentCustomerData = await response.json();
        console.log('✅ Profile loaded from database:', currentCustomerData);
        console.log('   - Name:', currentCustomerData.cusName);
        console.log('   - Phone:', currentCustomerData.mobileNo);
        console.log('   - Address:', currentCustomerData.address);
        
        // Show display view if data exists and has name (indicating complete profile)
        if (currentCustomerData.cusName && currentCustomerData.cusName.trim() !== '') {
          console.log('✅ Profile is complete, showing display view');
          showDisplayView(currentCustomerData);
        } else {
          // Data exists but incomplete, show form to complete
          console.log('⚠️ Profile is incomplete, showing form view');
          showFormView(currentCustomerData);
        }
      } else {
        // No existing data, show form view
        console.log('⚠️ No existing profile found (status ' + response.status + '), showing form');
        currentCustomerData = { email: email };
        showFormView(currentCustomerData);
      }
    } catch (error) {
      console.error('❌ Error loading profile:', error);
      // Show form view on error
      currentCustomerData = { email: email };
      showFormView(currentCustomerData);
    }
  }

  // Open account details modal
  if (accountBtn) {
    accountBtn.addEventListener('click', async () => {
      await loadAccountInfo();
      accountDetailsOverlay.classList.add('active');
    });
  }

  // Edit button - switch to form view
  if (editAccountBtn) {
    editAccountBtn.addEventListener('click', () => {
      showFormView(currentCustomerData);
    });
  }

  // Cancel button - switch back to display view
  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      if (currentCustomerData && currentCustomerData.cusName) {
        showDisplayView(currentCustomerData);
      } else {
        accountDetailsOverlay.classList.remove('active');
      }
    });
  }

  // Save account information
  if (accountInfoForm) {
    accountInfoForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = getSignedInEmail();
      if (!email) {
        alert('❌ Please log in to save your information');
        return;
      }

      const formData = {
        cusName: document.getElementById('customerName').value.trim(),
        mobileNo: document.getElementById('phoneNumber').value.trim(),
        email: email,
        address: document.getElementById('deliveryAddress').value.trim(),
        city: document.getElementById('city').value.trim(),
        pincode: document.getElementById('pincode').value.trim()
      };
      
      console.log('📋 Form data to save:', formData);

      try {
        console.log('💾 Saving profile for:', email);
        
        // Check if customer already exists
        const checkResponse = await fetch(`${API_ENDPOINTS.customer}/email/${encodeURIComponent(email)}`);
        
        let response;
        if (checkResponse.ok) {
          // Customer exists, update
          const existingCustomer = await checkResponse.json();
          console.log('Updating existing profile ID:', existingCustomer.id);
          response = await fetch(`${API_ENDPOINTS.customer}/${existingCustomer.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
        } else {
          // Customer doesn't exist, create new
          console.log('Creating new profile');
          response = await fetch(API_ENDPOINTS.customer, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
        }

        if (response.ok) {
          const savedData = await response.json();
          console.log('✅ Profile saved successfully:', savedData);
          alert('✅ Profile saved successfully!');
          
          // Update current customer data with saved data
          currentCustomerData = savedData;
          
          // Reload data from database to ensure we have the latest saved version
          console.log('🔄 Reloading profile from database...');
          await loadAccountInfo();
        } else {
          const errorText = await response.text();
          console.error('❌ Save failed with status:', response.status, errorText);
          throw new Error(`Failed to save profile: ${errorText}`);
        }
      } catch (error) {
        console.error('❌ Error saving profile:', error);
        alert('❌ Failed to save profile. Please try again.');
      }
    });
  }
})();
