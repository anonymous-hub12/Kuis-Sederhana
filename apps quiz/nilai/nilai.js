const list = document.getElementById('list-nilai');
const cats = ['math', 'Basket', 'Renang'];
const labels = {'math': 'Matematika', 'Basket': 'Basket', 'Renang': 'Renang'};

let html = '';
let found = false;

cats.forEach(cat => {
    const val = localStorage.getItem('score_' + cat);
    if(val !== null) {
        found = true;
        let cls = val >= 60 ? 'good' : 'bad';
        html += `
        <div class="history-item">
            <strong>${labels[cat]}</strong>
            <span class="badge ${cls}">${val}</span>
        </div>`;
    }
});

if(!found) {
    html = `<p style="text-align:center; color:#888;">Belum ada kuis yang dikerjakan.</p>`;
}

list.innerHTML = html;