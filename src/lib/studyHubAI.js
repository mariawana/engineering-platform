
async function callStudyAPI(endpoint, payload) {
  let response

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
  } catch (error) {
    throw new Error(
      'Unable to connect to the study server. Please check your internet connection.'
    )
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      data.error || `Request failed (${response.status}) at ${endpoint}`
    )
  }

  return data
}

export async function generateStudySet(options = {}) {
  const data = await callStudyAPI(
    '/api/study/generate',
    options
  )

  let result = data.result ?? data.text ?? data.content

  if (!result) {
    throw new Error('The study server returned an empty response.')
  }

  if (typeof result === 'string') {
    try {
      result = JSON.parse(result)
    } catch {
      throw new Error(
        'The generated study set is not valid JSON. Please try again.'
      )
    }
  }

  return result
}
