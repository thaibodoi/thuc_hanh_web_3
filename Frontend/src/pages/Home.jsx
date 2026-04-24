import React, { useState, useEffect } from 'react';
import { getTasks, createTask, deleteTask } from '../api/apiService';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);

  const projects = [
    {
      title: "AI Dashboard Concept",
      desc: "Một giao diện quản lý thông minh sử dụng React và Machine Learning API để phân tích dữ liệu thời gian thực.",
      tags: ["React", "Tailwind", "Python"]
    },
    {
      title: "E-Commerce Luxury",
      desc: "Trang web bán hàng cao cấp với trải nghiệm người dùng mượt mà và hệ thống thanh toán tích hợp.",
      tags: ["Next.js", "Stripe", "Framer Motion"]
    },
    {
      title: "Minimalist Social App",
      desc: "Mạng xã hội tập trung vào quyền riêng tư và thiết kế tối giản, loại bỏ mọi sự xao nhãng.",
      tags: ["React Native", "Firebase"]
    }
  ];

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async () => {
    if (!newTask.trim()) return;
    try {
      await createTask({ title: newTask, isCompleted: false });
      setNewTask('');
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await updateTask(task.id, { ...task, isCompleted: !task.isCompleted });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero container">
        <h1 className="gradient-text">Xây dựng Trải nghiệm Kỹ thuật số Tương lai</h1>
        <p>
          Tôi là một Full-stack Developer chuyên tạo ra các giải pháp web hiện đại,
          tối ưu hiệu suất và mang lại giá trị thực cho người dùng.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a href="#projects" className="btn btn-primary">Xem dự án của tôi</a>
          <button className="btn" style={{ border: '1px solid var(--glass-border)', color: 'white' }}>Liên hệ ngay</button>
        </div>
      </section>

      {/* Task Manager Section (Backend Demo) */}
      <section id="tasks" className="container" style={{ marginTop: '4rem' }}>
        <h2 className="section-title">Quản lý Công việc (Full CRUD)</h2>
        <div className="glass-card" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <input 
              type="text" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Nhập công việc mới..."
              style={{
                flex: 1,
                padding: '0.8rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                color: 'white'
              }}
            />
            <button onClick={handleAddTask} className="btn btn-primary">Thêm (POST)</button>
          </div>

          {loading ? (
            <p>Đang tải dữ liệu từ Backend (GET)...</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {tasks.length === 0 ? (
                <p style={{ opacity: 0.5 }}>Chưa có công việc nào từ Database.</p>
              ) : (
                tasks.map(task => (
                  <li key={task.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    borderBottom: '1px solid var(--glass-border)',
                    marginBottom: '0.5rem',
                    background: task.isCompleted ? 'rgba(34, 197, 94, 0.05)' : 'transparent'
                  }}>
                    <span style={{ 
                      textDecoration: task.isCompleted ? 'line-through' : 'none',
                      opacity: task.isCompleted ? 0.5 : 1
                    }}>
                      {task.title}
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => handleToggleTask(task)}
                        style={{
                          background: task.isCompleted ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                          color: task.isCompleted ? '#22c55e' : 'white',
                          border: 'none',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        {task.isCompleted ? 'Xong' : 'Làm'} (PUT)
                      </button>
                      <button 
                        onClick={() => handleDeleteTask(task.id)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                          border: 'none',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Xóa (DELETE)
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>
      </section>


      {/* Projects Section */}
      <section id="projects" className="projects container">
        <h2 className="section-title">Dự án tiêu biểu</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div style={{
                width: '100%',
                height: '180px',
                background: 'linear-gradient(45deg, #1e293b, #334155)',
                borderRadius: '16px',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {project.tags.map((tag, i) => (
                  <span key={i} style={{
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.8rem',
                    background: 'var(--glass)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '100px',
                    color: 'var(--primary)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;

