// Help Us System
(function initHelpUs() {
  const helpUsBtn = document.getElementById('helpUsBtn');
  const helpUsOverlay = document.getElementById('helpUsOverlay');
  const closeHelpUs = document.getElementById('closeHelpUs');
  const helpUsForm = document.getElementById('helpUsForm');

  // Open Help Us modal
  if (helpUsBtn) {
    helpUsBtn.addEventListener('click', () => {
      // Auto-fill email if user is logged in
      const email = getSignedInEmail();
      if (email) {
        document.getElementById('helpEmail').value = email;
      }
      helpUsOverlay.classList.add('active');
    });
  }

  // Close Help Us modal
  if (closeHelpUs) {
    closeHelpUs.addEventListener('click', () => {
      helpUsOverlay.classList.remove('active');
    });
  }

  // Close on overlay click
  if (helpUsOverlay) {
    helpUsOverlay.addEventListener('click', (e) => {
      if (e.target === helpUsOverlay) {
        helpUsOverlay.classList.remove('active');
      }
    });
  }

  // Submit Help Us form
  if (helpUsForm) {
    helpUsForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('helpName').value.trim();
      const phone = document.getElementById('helpPhone').value.trim();
      const email = document.getElementById('helpEmail').value.trim();
      const message = document.getElementById('helpMessage').value.trim();

      const formData = {
        name: name,
        phone: phone,
        email: email,
        message: message
      };

      try {
        // Create new feedback entry
        const response = await fetch(API_ENDPOINTS.feedback, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          // Reset form and close modal
          helpUsForm.reset();
          helpUsOverlay.classList.remove('active');
          
          // Show success modal
          const feedbackSuccessOverlay = document.getElementById('feedbackSuccessOverlay');
          if (feedbackSuccessOverlay) {
            feedbackSuccessOverlay.classList.add('active');
          }
        } else {
          throw new Error('Failed to submit feedback');
        }
      } catch (error) {
        console.error('Error submitting feedback:', error);
        alert('❌ Failed to submit feedback. Please try again.');
      }
    });
  }

  // Handle Return to Home button
  const returnToHomeBtn = document.getElementById('returnToHome');
  const feedbackSuccessOverlay = document.getElementById('feedbackSuccessOverlay');
  
  if (returnToHomeBtn && feedbackSuccessOverlay) {
    returnToHomeBtn.addEventListener('click', () => {
      // Close the success modal
      feedbackSuccessOverlay.classList.remove('active');
      
      // Scroll to top of page (home/shopping section)
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
})();
