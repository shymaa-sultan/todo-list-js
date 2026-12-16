const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const searchInput = document.getElementById('searchInput');
const itemsList = document.getElementById('itemsList');
const counter = document.getElementById('counter');

let items = [];

function renderList() {
  itemsList.innerHTML = '';
  const filterText = searchInput.value.toLowerCase();

  for (let i = 0; i < items.length; i++) {
    const currentItem = items[i];

    if (currentItem.toLowerCase().includes(filterText)) {
      const li = document.createElement('li');
      li.className = 'flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-lg';
      
      const span = document.createElement('span');
      span.textContent = currentItem;
      span.className = 'text-gray-800 break-all';

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.className = 'bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm ml-2 shrink-0 transition';
      
      deleteBtn.onclick = function() {
        deleteItem(i);
      };

      li.appendChild(span);
      li.appendChild(deleteBtn);
      itemsList.appendChild(li);
    }
  }

  counter.textContent = items.length;
}

function addItem() {
  const text = itemInput.value.trim();

  if (text === '') {
    return;
  }

  items.push(text);
  itemInput.value = '';
  renderList();
}

function deleteItem(index) {
  items.splice(index, 1);
  renderList();
}

addBtn.addEventListener('click', addItem);

itemInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    addItem();
  }
});

searchInput.addEventListener('input', renderList);