(()=>{'use strict';
function flashLabel(btn,text){if(!btn.dataset.label){btn.dataset.label=btn.textContent;btn.dataset.aria=btn.getAttribute('aria-label')||'';}clearTimeout(Number(btn.dataset.timer));btn.textContent=text;btn.setAttribute('aria-label',text);btn.dataset.timer=String(setTimeout(()=>{btn.textContent=btn.dataset.label;if(btn.dataset.aria)btn.setAttribute('aria-label',btn.dataset.aria);else btn.removeAttribute('aria-label');},1800));}
const button=document.getElementById('copy-command');
      const commands=['git clone https://github.com/su394611-del/Transformers-Training.git','cd Transformers-Training','py -3.12 -m venv .venv','.\\.venv\\Scripts\\Activate.ps1','python -m pip install --upgrade pip','python -m pip install -r requirements_distilbert.txt','python DistilBERT_Colab_Fixed_2026.py'].join('\n');
      if(button){button.addEventListener('click',async()=>{
        try{await navigator.clipboard.writeText(commands);flashLabel(button,'Copied ✓');}
        catch(_){flashLabel(button,'Select code to copy');}
      });}
      document.querySelectorAll('.mobile-menu .menu-links a').forEach(link=>link.addEventListener('click',()=>{const menu=document.querySelector('.mobile-menu');if(menu)menu.open=false;}));
    })();
