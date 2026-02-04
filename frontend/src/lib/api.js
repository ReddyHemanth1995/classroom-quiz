export async function apiFetch(path, { method = 'GET', body = null, form = false, headers = {}, ...rest } = {}) {
  const token = localStorage.getItem('token')
  const finalHeaders = { ...headers }

  if (token) {
    finalHeaders['Authorization'] = Bearer 
  }

  let payload = null
  if (body != null) {
    if (form) {
      finalHeaders['Content-Type'] = 'application/x-www-form-urlencoded'
      payload = new URLSearchParams(body).toString()
    } else {
      finalHeaders['Content-Type'] = 'application/json'
      payload = JSON.stringify(body)
    }
  }

  const res = await fetch(path, {
    method,
    headers: finalHeaders,
    body: payload,
    ...rest,
  })

  const text = await res.text()
  try {
    const json = text ? JSON.parse(text) : null
    if (!res.ok) {
      const err = new Error(json?.detail || json?.message || res.statusText || 'Request failed')
      err.status = res.status
      err.data = json
      throw err
    }
    return json
  } catch (e) {
    if (!res.ok) {
      const err = new Error(text || res.statusText || 'Request failed')
      err.status = res.status
      err.data = text
      throw err
    }
    return text
  }
}
