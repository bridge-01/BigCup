document.getElementById('start-button').addEventListener('click', () => {
  const namesText = document.getElementById('student-names').value;
  
  // Split by newline and filter out any empty lines
  const studentList = namesText.split('\n').map(name => name.trim()).filter(name => name !== '');
  
  if (studentList.length > 0) {
    // Use the exposed API from preload.js to send data to the main process
    window.electronAPI.startSession(studentList);
  } else {
    alert('请输入至少一个学生的名字。');
  }
});
