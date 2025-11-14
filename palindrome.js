   const txt = document.getElementById('txt');
    const checkBtn = document.getElementById('checkBtn');
    const clearBtn = document.getElementById('clearBtn');
    const badge = document.getElementById('badge');
    const message = document.getElementById('message');
    const meta = document.getElementById('meta');

    function normalize(s){
      return s.toLowerCase().replace(/[^a-z0-9]/g,'');
    }

    function isPalindrome(s){
      // Fast two-pointer check on normalized string
      let i = 0, j = s.length - 1;
      while(i < j){
        if(s[i] !== s[j]) return false;
        i++; j--;
      }
      return true;
    }

    function updateUI(raw){
      const norm = normalize(raw);
      meta.textContent = norm.length ? `Normalized: "${norm}" (length ${norm.length})` : 'Normalized text will appear here';

      if(!norm){
        badge.textContent = '?';
        badge.className = 'badge';
        message.textContent = 'Enter text and press Check';
        return;
      }

      const ok = isPalindrome(norm);
      if(ok){
        badge.textContent = 'YES';
        badge.className = 'badge ok';
        message.textContent = 'It\'s a palindrome 🎉';
      } else {
        badge.textContent = 'NO';
        badge.className = 'badge no';
        message.textContent = 'Not a palindrome';
      }
    }

    checkBtn.addEventListener('click', ()=> updateUI(txt.value));
    clearBtn.addEventListener('click', ()=>{ txt.value=''; txt.focus(); updateUI(''); });

    // Press Enter to check
    txt.addEventListener('keydown', (e)=>{ if(e.key === 'Enter'){ e.preventDefault(); updateUI(txt.value); } });

    // Live check (debounced)
    let timer;
    txt.addEventListener('input', ()=>{
      clearTimeout(timer);
      timer = setTimeout(()=> updateUI(txt.value), 350);
    });

    // initial
    updateUI('');