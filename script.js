(function(){
  const courseList = document.getElementById('courseList');
  const addBtn = document.getElementById('addBtn');
  const countHint = document.getElementById('countHint');
  const totalCreditsEl = document.getElementById('totalCredits');
  const totalCoursesEl = document.getElementById('totalCourses');
  const weightedAvgEl = document.getElementById('weightedAvg');
  const statusMsg = document.getElementById('statusMsg');

  let rowId = 0;

  function createRow(prefill){
    const id = ++rowId;
    const row = document.createElement('div');
    row.className = 'course-row';
    row.dataset.id = id;
    row.innerHTML = `
      <input type="number" class="num credits" placeholder="Créditos" step="1" min="0" value="${prefill && prefill.credits != null ? prefill.credits : ''}">
      <input type="number" class="num grade" placeholder="Nota" step="0.01" min="0" value="${prefill && prefill.grade != null ? prefill.grade : ''}">
      <button type="button" class="remove-btn" title="Quitar curso">&times;</button>
    `;
    courseList.appendChild(row);

    row.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('input', () => { inp.classList.remove('invalid'); calculate(); });
    });
    row.querySelector('.remove-btn').addEventListener('click', () => {
      row.remove();
      updateRemoveButtons();
      calculate();
    });

    updateRemoveButtons();
    return row;
  }

  function updateRemoveButtons(){
    const rows = courseList.querySelectorAll('.course-row');
    rows.forEach(r => {
      r.querySelector('.remove-btn').disabled = rows.length <= 1;
    });
    countHint.textContent = rows.length + (rows.length === 1 ? ' curso' : ' cursos');
  }

  function calculate(){
    const rows = courseList.querySelectorAll('.course-row');
    let weightedSum = 0;
    let totalCredits = 0;
    let filled = 0;
    let hasError = false;

    rows.forEach(row => {
      const gradeInput = row.querySelector('.grade');
      const creditsInput = row.querySelector('.credits');
      const gradeRaw = gradeInput.value.trim();
      const creditsRaw = creditsInput.value.trim();

      if (gradeRaw === '' && creditsRaw === '') return;

      const grade = parseFloat(gradeRaw);
      const credits = parseFloat(creditsRaw);

      const gradeOk = !isNaN(grade) && grade >= 0 && grade <= 20;
      const creditsOk = !isNaN(credits) && credits >= 0;

      gradeInput.classList.toggle('invalid', gradeRaw !== '' && !gradeOk);
      creditsInput.classList.toggle('invalid', creditsRaw !== '' && !creditsOk);

      if (gradeRaw === '' || creditsRaw === '' || !gradeOk || !creditsOk){
        hasError = true;
        return;
      }

      weightedSum += grade * credits;
      totalCredits += credits;
      filled++;
    });

    totalCreditsEl.textContent = totalCredits % 1 === 0 ? totalCredits.toFixed(0) : totalCredits.toFixed(2);
    totalCoursesEl.textContent = filled;

    weightedAvgEl.textContent = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : '0.00';

    if (hasError){
      statusMsg.textContent = 'Revisa los campos marcados: la nota va de 0 a 20 y los créditos no pueden ser negativos.';
      statusMsg.classList.add('error');
    } else {
      statusMsg.textContent = '';
      statusMsg.classList.remove('error');
    }
  }

  addBtn.addEventListener('click', () => {
    createRow();
    const rows = courseList.querySelectorAll('.course-row');
    rows[rows.length - 1].querySelector('.credits').focus();
  });

  // Start with three empty rows ready to fill in
  createRow();
  createRow();
  createRow();
  calculate();
})();
