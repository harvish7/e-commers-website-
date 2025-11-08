// Profile System
(function initProfile() {
  const profileBtn = document.getElementById('profileBtn');
  const profileOverlay = document.getElementById('profileOverlay');
  const closeProfile = document.getElementById('closeProfile');
  const profileForm = document.getElementById('profileForm');

  // Open profile modal
  if (profileBtn) {
    profileBtn.addEventListener('click', async () => {
      const email = getSignedInEmail();
      if (!email) {
        alert('❌ Please log in to view your profile');
        return;
      }

      // Load existing profile data
      try {
        const response = await fetch(`${API_ENDPOINTS.customer}/email/${encodeURIComponent(email)}`);
        if (response.ok) {
          const data = await response.json();
          document.getElementById('profileName').value = data.cusName || '';
          document.getElementById('profilePhone').value = data.mobileNo || '';
          document.getElementById('profileAddress').value = data.message || '';
        }
      } catch (error) {
        console.log('No existing profile data found');
      }

      profileOverlay.classList.add('active');
    });
  }

  // Close profile modal
  if (closeProfile) {
    closeProfile.addEventListener('click', () => {
      profileOverlay.classList.remove('active');
    });
  }

  // Close on overlay click
  if (profileOverlay) {
    profileOverlay.addEventListener('click', (e) => {
      if (e.target === profileOverlay) {
        profileOverlay.classList.remove('active');
      }
    });
  }

  // Save profile
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = getSignedInEmail();
      if (!email) {
        alert('❌ Please log in to save your profile');
        return;
      }

      const formData = {
        cusName: document.getElementById('profileName').value.trim(),
        mobileNo: document.getElementById('profilePhone').value.trim(),
        message: document.getElementById('profileAddress').value.trim(),
        email: email
      };

      try {
        // Check if customer already exists
        const checkResponse = await fetch(`${API_ENDPOINTS.customer}/email/${encodeURIComponent(email)}`);
        
        let response;
        if (checkResponse.ok) {
          // Customer exists, update
          const existingCustomer = await checkResponse.json();
          response = await fetch(`${API_ENDPOINTS.customer}/${existingCustomer.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
        } else {
          // Customer doesn't exist, create new
          response = await fetch(API_ENDPOINTS.customer, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          });
        }

        if (response.ok) {
          alert('✅ Profile saved successfully!');
          profileOverlay.classList.remove('active');
        } else {
          throw new Error('Failed to save profile');
        }
      } catch (error) {
        console.error('Error saving profile:', error);
        alert('❌ Failed to save profile. Please try again.');
      }
    });
  }
})();
