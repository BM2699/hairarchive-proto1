// Debug logger
function log(msg, isError = false) {
    const debugLog = document.getElementById('debugLog');
    if (!debugLog) return;
    
    const time = new Date().toLocaleTimeString();
    const line = `[${time}] ${isError ? '❌' : '✓'} ${msg}\n`;
    debugLog.textContent += line;
    debugLog.scrollTop = debugLog.scrollHeight;
    console.log(msg);
}

// File input handling
document.getElementById('file').addEventListener('change', (e) => {
    const name = e.target.files[0]?.name || '';
    document.getElementById('fileName').textContent = name ? `Selected: ${name}` : '';
});

// Form submission handler
document.getElementById('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const messageEl = document.getElementById('message');
    
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const file = document.getElementById('file').files[0];
    
    if (!file) {
        showMessage('Please select an image', false);
        return;
    }
    
    // Check file type - only allow web-friendly formats
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
        showMessage('Please upload a JPG, PNG, GIF, or WebP image. HEIC files are not supported.', false);
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Uploading...';
    messageEl.style.display = 'none';
    
    try {
        log('Starting upload...');
        
        // 1. Upload image to Supabase Storage
        const fileName = `${Date.now()}_${file.name}`;
        log('Uploading to Storage...');
        
        const { data: uploadData, error: uploadError } = await supabase
            .storage
            .from('submissions')
            .upload(fileName, file);
        
        if (uploadError) {
            throw uploadError;
        }
        
        log('✓ Storage upload complete');
        
        // 2. Get public URL for the image
        const { data: urlData } = supabase
            .storage
            .from('submissions')
            .getPublicUrl(fileName);
        
        const imageUrl = urlData.publicUrl;
        log(`✓ Image URL: ${imageUrl.substring(0, 50)}...`);
        
        // 3. Save to Supabase Database
        log('Writing to database...');
        
        const { data, error } = await supabase
            .from('submissions')
            .insert([
                {
                    title: title,
                    description: description || '',
                    image_url: imageUrl
                }
            ])
            .select();
        
        if (error) {
            throw error;
        }
        
        log(`✓ SUCCESS! Saved to database`);
        log(`✓ Record ID: ${data[0].id}`);
        
        showMessage('✓ Submission successful!', true);
        document.getElementById('form').reset();
        document.getElementById('fileName').textContent = '';
        
    } catch (error) {
        log(`❌ Error: ${error.message}`, true);
        console.error('Full error:', error);
        showMessage(`Error: ${error.message}`, false);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
    }
});

function showMessage(text, isSuccess) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message ${isSuccess ? 'success' : 'error'}`;
    messageEl.style.display = 'block';
}

log('Supabase app ready');