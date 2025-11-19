/**
 * Submit waitlist data to the API
 * @param {Object} data - The onboarding data
 * @returns {Promise} - API response
 */
export async function submitWaitlist(data) {
  // Format the data according to the spec
  const payload = {
    topics: data.topics,
    answers: data.answers,
    comfort: data.comfort,
    tz: data.tz,
    availability: data.availability,
    email: data.email,
    name: data.name,
    consent: data.consent
  }

  // For now, just log the payload
  // In production, this would be a real API call
  console.log('Submitting to /api/waitlist:', payload)

  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: payload })
    }, 500)
  })

  // Uncomment for real API:
  // const response = await fetch('/api/waitlist', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(payload),
  // })
  // return response.json()
}
