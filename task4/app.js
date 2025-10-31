$(function () {
  loadPosts();

  $('#postsTable').on('click', '.btn-delete', handleDelete);
  $('#postsTable').on('click', '.btn-edit', handleEdit);
  $('#btnAddNew').click(showAddModal);
  $('#saveBtn').click(savePost);

  function loadPosts() {
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts',
      method: 'GET',
      error: function () {
        $('#postsTable tbody').html(
          "<tr><td colspan='4'>An error occurred</td></tr>"
        );
      },
      success: function (response) {
        var tbody = $('#postsTable tbody');
        tbody.empty();

        response.slice(0, 8).forEach(function (post) {
          tbody.append(`
            <tr data-id="${post.id}">
              <td>${post.id}</td>
              <td>${post.title}</td>
              <td>${post.body}</td>
              <td>
                <button class="btn btn-sm btn-warning btn-edit">Edit</button>
                <button class="btn btn-sm btn-danger btn-delete">Delete</button>
              </td>
            </tr>
          `);
        });
      },
    });
  }

  function addPost(title, body) {
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts',
      method: 'POST',
      data: { title, body, userId: 1 },
      success: function (res) {
        const tbody = $('#postsTable tbody');

        tbody.prepend(`
        <tr data-id="${res.id}">
          <td>${res.id}</td>
          <td>${title}</td>
          <td>${body}</td>
          <td>
            <button class="btn btn-sm btn-warning btn-edit">Edit</button>
            <button class="btn btn-sm btn-danger btn-delete">Delete</button>
          </td>
        </tr>
      `);
        $('#postModal').modal('hide');
      },
    });
  }

  function updatePost(id, title, body) {
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts/' + id,
      method: 'PUT',
      data: { title, body, userId: 1 },
      success: function () {
        const row = $(`#postsTable tr[data-id="${id}"]`);
        row.find('td:eq(1)').text(title);
        row.find('td:eq(2)').text(body);
        $('#postModal').modal('hide');
      },
    });
  }

  function handleDelete() {
    const id = $(this).closest('tr').data('id');
    if (!confirm('Delete post #' + id + '?')) return;
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts/' + id,
      method: 'DELETE',
      success: function () {
        $(`#postsTable tr[data-id="${id}"]`).remove();
      },
    });
  }

  function handleEdit() {
    var row = $(this).closest('tr');

    var id = row.data('id');
    var title = row.find('td:eq(1)').text();
    var body = row.find('td:eq(2)').text();

    $('#modalTitle').text('Edit Post');
    $('#postId').val(id);
    $('#title').val(title);
    $('#body').val(body);

    $('#postModal').modal('show');
  }

  function showAddModal() {
    $('#modalTitle').text('Add Post');
    $('#postId').val('');
    $('#title').val('');
    $('#body').val('');
  }

  function savePost(e) {
    e.preventDefault();
    var id = $('#postId').val();
    var title = $('#title').val();
    var body = $('#body').val();

    if (id) {
      updatePost(id, title, body);
    } else {
      addPost(title, body);
    }
  }
});
