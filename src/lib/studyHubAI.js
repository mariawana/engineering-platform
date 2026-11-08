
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
  let cleaned = result
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim()

  try {
    result = JSON.parse(cleaned)
  } catch {
    const startObject = cleaned.indexOf('{')
    const startArray = cleaned.indexOf('[')

    let start = -1

    if (startObject === -1) start = startArray
    else if (startArray === -1) start = startObject
    else start = Math.min(startObject, startArray)

    if (start !== -1) {
      const endObject = cleaned.lastIndexOf('}')
      const endArray = cleaned.lastIndexOf(']')
      const end = Math.max(endObject, endArray)

      if (end > start) {
        try {
          result = JSON.parse(cleaned.slice(start, end + 1))
        } catch {
          throw new Error('Gemini returned an incomplete study set. Please try again.')
        }
      } else {
        throw new Error('Gemini returned incomplete JSON. Please try again.')
      }
    } else {
      throw new Error('Gemini did not return structured study data. Please try again.')
    }
  }
}
  return result
}
