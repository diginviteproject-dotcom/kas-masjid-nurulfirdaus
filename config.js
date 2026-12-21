const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxqAzlPeTXGgtO4hUEaEczl6T8XmqH3xeqJCSI8cHz7D8VHUR3pHByTv1RQdTjGcI1Y/exec',
  APP_NAME: 'Kas Masjid Nurul Firdaus'
};

async function callApi(fn, args = []) {
  const response = await fetch(CONFIG.API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({ fn, args })
  });

  const text = await response.text();
  
  // Debug: log response untuk troubleshooting
  console.log('API Response:', text.substring(0, 200));
  
  try {
    const result = JSON.parse(text);
    if (!result.ok) throw new Error(result.error || 'Terjadi kesalahan');
    return result.data;
  } catch (e) {
    console.error('Parse error. Response:', text);
    throw new Error('Server error: ' + e.message);
  }
}
