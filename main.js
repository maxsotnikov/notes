// ---------------хранение данных---------------
const model = {
  notes: [],
  isShowOnlyFavorite: false,

  //1. добаление заметки
  addNote(title, description, color) {
    const note = {
      id: new Date().getTime(),
      title,
      description,
      color,
      isFavorite: false,
    };

    this.notes.unshift(note);
    
    this.noteCount()
    this.updateNotesView()
  },

  //2. Удаление заметки
  deleteNote(noteId) {
    this.notes = this.notes.filter((note) => note.id !== noteId);

    this.noteCount()
    this.updateNotesView()  
  },

  //3. Добавить/убрать заметку из избранного
  favoriteNote(noteId) {
    this.notes = this.notes.map((note) => {
      if (note.id === noteId) {
        note.isFavorite = !note.isFavorite;
      }
      return note;
    });

    this.noteCount()
    this.updateNotesView()
  },

  //4. Фильтрация заметок
  toggleShowOnlyFavorite(onlyFavorites) {
    this.isShowOnlyFavorite = onlyFavorites
    
    this.noteCount()
    this.updateNotesView()
  },

  //5. Метод показа заметок всего/избранные
  noteCount() {
this.isShowOnlyFavorite ? view.renderFavoriteNotesCount(this.notes) : view.renderNotesCount(this.notes)
    }, 

  //6. Обновление вида, после фильтрации на избранные заметки
  updateNotesView() {
    const notesToRender = this.isShowOnlyFavorite ? this.notes.filter(note => note.isFavorite) : this.notes
    
    view.renderNotes(notesToRender)
    }, 

    
};

// ---------------отображение данных---------------
const view = {
  //1. Инициализация
  init() {
    this.renderNotes(model.notes);
    model.noteCount()

    const form = document.querySelector(".note-form");
    const input = document.querySelector(".input");
    const textarea = document.querySelector(".textarea");
    const notesList = document.querySelector(".notes-list");
    
    //1. Добавляем обработчик события на форму
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const title = input.value;
      const description = textarea.value;
      const color = document.querySelector(".radio:checked").value;

      const isAdded = controller.addNote(title, description, color);

      //сбрасываем элементы формы
      if (isAdded) {
        input.value = "";
        textarea.value = "";
        const defaultColor = document.querySelector('.radio[value="yellow"]');
        defaultColor.checked = true;
      }
    });

    //2. Удаляем заметку
    notesList.addEventListener("click", function (event) {
      const trashBtn = event.target.closest('.trash')
      if (trashBtn) {
        const listItem = trashBtn.closest('li')
        const noteId = +listItem.id;
        controller.deleteNote(noteId);
      }
    });
    
    //3. Добавляем в избранное
    notesList.addEventListener("click", function (event) {
      const heartBtn = event.target.closest('.heart')
      if (heartBtn) {
        const listItem = heartBtn.closest('li')
        const noteId = +listItem.id;
        controller.favoriteNote(noteId);
      }
    });
  },

  //2. Рендер списка заметок
  renderNotes(notes) {
    const notesList = document.querySelector(".notes-list");
    const filterBox = document.querySelector('.filter-box')

    if (notes.length === 0) {
      return (notesList.innerHTML = `<h2 class="title-no-notes">У вас нет еще ни одной заметки <br>
Заполните поля выше и создайте свою первую заметку!</h2>`);
    }

    let notesHTML = "";
    for (let i = 0; i < notes.length; i++) {
      const note = notes[i];
      notesHTML += `
        <li id="${note.id}" class="note ${note.color}"> 
          <div class="note-title-wrapper">
            <h2 class="note-title">${note.title}</h2>
            <div class="buttons">
              <button class="heart"><img src="./images/icons/heart-${note.isFavorite ? 'active' : 'inactive'}.png" alt=""></button>
              <button class="trash"><img src="./images/icons/trash.png" alt="trash"></button>
            </div>
          </div>
            <div class="note-description">${note.description}</div>
        </li>
        `;
    }
    
    notesList.innerHTML = notesHTML;

    //1. Фильтруем избранное
    filterBox.innerHTML = `
    <label class="favorites-title">
      <input class="checkbox" type="checkbox">
      Показать только избранные заметки
    </label>
    `
    const checkbox = document.querySelector('.checkbox')
    checkbox.checked = model.isShowOnlyFavorite;
    checkbox.addEventListener('click', function() {
      const onlyFavorites = checkbox.checked 
      controller.toggleShowOnlyFavorite(onlyFavorites)
    })
  },

  //3. Cчетчик количества заметок
  renderNotesCount(notes) {
    const numberOfNotes = document.querySelector('.number-of-notes')
    numberOfNotes.innerHTML = `
    <img src="./images/notes.png" alt="notes" class="notes-image" />
    <span class="title-number-of-notes">Всего заметок: 
      <span class="num">${notes.length}</span>
    </span>
    `
  },

  renderFavoriteNotesCount(notes) {
    const numberOfNotes = document.querySelector('.number-of-notes')
    const onlyFavorites = notes.filter(note => note.isFavorite === true)

    numberOfNotes.innerHTML = `
    <img src="./images/notes.png" alt="notes" class="notes-image" />
    <span class="title-number-of-notes">Всего избранных заметок: 
      <span class="num">${onlyFavorites.length}</span>
    </span>
    `
  },
  //4. Cообщение о добавлении заметки
  showDoneMessage() {
    const messagesBox = document.querySelector(".messages-box");
    const isDoneMessage = document.createElement("div");
    isDoneMessage.classList.add("isDoneMessage");
    isDoneMessage.innerHTML = `
    <img class="isDoneImg" src="./images/icons/Done.png" alt="done">
    <h2 class="titleMessage">Заметка добавлена!</h2>
    `;
    messagesBox.prepend(isDoneMessage);
    setTimeout(() => isDoneMessage.remove(), 3000);
  },

  //5. Сообщение об удалении заметки
  showDeleteMessage() {
    const messagesBox = document.querySelector(".messages-box");
    const isDeleteMessage = document.createElement("div");
    isDeleteMessage.classList.add("isDeleteMessage");
    isDeleteMessage.innerHTML = `
    <h2 class="titleMessage">Заметка удалена!</h2>
    `;
    messagesBox.prepend(isDeleteMessage);
    setTimeout(() => isDeleteMessage.remove(), 3000);
  },

  //6. Cообщение об ошибке
  showErrorMessage(text) {
    const messagesBox = document.querySelector(".messages-box");
    const errorMessage = document.createElement("div");
    errorMessage.classList.add("errorMessage");
    errorMessage.innerHTML = `
    <img class="fillTheFieldsImg" src="./images/icons/warning.png" alt="warning">
    <h2 class="titleMessage">${text}</h2>
    `;
    messagesBox.prepend(errorMessage);
    setTimeout(() => errorMessage.remove(), 3000);
  },
};

// ---------------обработка действий пользователя, обновление модели---------------
const controller = {
  addNote(title, description, color) {
    if (title.trim() === "" || description.trim() === "") {
      return  view.showErrorMessage("Заполните все поля");
    }
    if (title.length > 50) {
      return view.showErrorMessage(
        "Максимальная длина заголовка - 50 символов"
      );
    }
    model.addNote(title, description, color);
    view.showDoneMessage();
    return true;
  },

  deleteNote(noteId) {
    model.deleteNote(noteId);
    view.showDeleteMessage()
  },

  favoriteNote(noteId) {
    model.favoriteNote(noteId);
  },

  toggleShowOnlyFavorite(onlyFavorites) {
    model.toggleShowOnlyFavorite(onlyFavorites)
  }
};

view.init();