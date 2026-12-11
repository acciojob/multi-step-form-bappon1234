import React from 'react';

const Step = ({
  step,
  formData,
  handleChange,
  nextStep,
  prevStep,
  handleSubmit,
}) => {
  return (
    <form onSubmit={handleSubmit}>
      {step === 1 && (
        <div id="step1">
          <h2>Customer Details</h2>
          <div>
            <label htmlFor="first_name">First Name:</label>
            <input
              type="text"
              id="first_name"
              value={formData.first_name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="last_name">Last Name:</label>
            <input
              type="text"
              id="last_name"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div id="step2">
          <h2>Car Details</h2>
          <div>
            <label htmlFor="model">Brand / Model:</label>
            <input
              type="text"
              id="model"
              value={formData.model}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="car_price">Model Price:</label>
            <input
              type="text"
              id="car_price"
              value={formData.car_price}
              onChange={handleChange}
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div id="step3">
          <h2>Payment Details</h2>
          <div>
            <label htmlFor="card_info">Credit Card Number:</label>
            <input
              type="text"
              id="card_info"
              value={formData.card_info}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="expiry_date">Expiration Date:</label>
            <input
              type="text"
              id="expiry_date"
              value={formData.expiry_date}
              onChange={handleChange}
            />
          </div>
        </div>
      )}

      <div style={{ marginTop: '15px' }}>
        {step > 1 && (
          <button type="button" onClick={prevStep}>
            Previous
          </button>
        )}

        {step < 3 && (
          <button type="button" onClick={nextStep}>
            Next
          </button>
        )}

        {step === 3 && <button type="submit">Submit</button>}
      </div>
    </form>
  );
};

export default Step;
