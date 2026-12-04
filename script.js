const DOM = {
  newDayEl: document.getElementById('day-number'),
  monthEl: document.getElementById('month-title'),
  nextEl: document.getElementById('nextBtn'),
  prevEl: document.getElementById('prevBtn'),
  yearEl: document.getElementById('year-title'),
  weekdayEl: document.getElementById('weekday-title'),
  daysGrid: document.getElementById('days-grid'),
  modal: document.getElementById('modal'),
  closedBtn: document.getElementById('closed-modal-btn'),
  timeEl: document.getElementById('time'),
  noteEl: document.getElementById('note'),
  addBtn: document.getElementById('addBtn'),
  delBtn: document.getElementById('delBtn'),
  todayBtn: document.getElementById('todayBtn'),
}

const STORAGE_NOTES = 'notes'

let cd = new Date()
let selectedDate = null

const getNotes = () => {
  const notes = localStorage.getItem(STORAGE_NOTES)
  return notes ? JSON.parse(notes) : {}
}

const saveNotes = (notes) => {
  localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes))
}

DOM.closedBtn.addEventListener('click', () => {
  DOM.modal.style.display = 'none'
})

DOM.nextEl.addEventListener('click', () => {
  cd.setMonth(cd.getMonth() + 1)
  renderCalendar()
})

DOM.todayBtn.addEventListener('click', () => {
  cd = new Date()
  renderCalendar()
})

DOM.prevEl.addEventListener('click', () => {
  cd.setMonth(cd.getMonth() - 1)
  renderCalendar()
})

DOM.addBtn.addEventListener('click', () => {
  const note = DOM.noteEl.value.trim()

  const notes = getNotes()

  if (note) {
    notes[selectedDate] = note
  } else {
    delete notes[selectedDate]
  }

  saveNotes(notes)
  renderCalendar()
  modal.style.display = 'none'
})

DOM.delBtn.addEventListener('click', () => {
  const notes = getNotes()

  if (selectedDate) {
    delete notes[selectedDate]
  }

  saveNotes(notes)
  renderCalendar()
  modal.style.display = 'none'
})

const renderCalendar = () => {
  const yr = cd.getFullYear()
  const mth = cd.getMonth()
  const date = cd.getDate()
  const newDay = cd.getDay()

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const weeks = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Satursday']

  DOM.monthEl.textContent = `${months[mth]}`
  DOM.yearEl.textContent = `${yr}`
  DOM.newDayEl.textContent = `${date.toString().padStart(2, '0')}`
  DOM.weekdayEl.textContent = `${weeks[newDay].toString().toUpperCase()}`

  DOM.daysGrid.innerHTML = ''

  const emptyDays = new Date(yr, mth, 1).getDay()
  const daysInMonth = new Date(yr, mth + 1, 0).getDate()
  const notes = getNotes()
  const today = new Date()

  for (let i = 0; i <= emptyDays; i++) {
    const empty = document.createElement('div')
    empty.classList.add('empty', 'day')
    DOM.daysGrid.appendChild(empty)
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayEl = document.createElement('div')
    dayEl.classList.add('day')
    dayEl.textContent = day

    const noteDateKey = `${yr}-${mth.toString().padStart('2', 0)}-${day.toString().padStart('2', 0)}`

    if (yr === today.getFullYear() && mth === today.getMonth() && day === today.getDate()) {
      dayEl.classList.add('today')
    }

    if (notes[noteDateKey]) {
      dayEl.classList.add('has-a-note')
    }

    dayEl.addEventListener('click', () => {
      selectedDate = noteDateKey

      DOM.noteEl.value = notes[noteDateKey] ?? []

      DOM.modal.style.display = 'flex'
    })

    DOM.daysGrid.appendChild(dayEl)
  }
}

const init = () => {
  renderCalendar()
}
init()
