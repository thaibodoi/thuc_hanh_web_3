import React from 'react';

const AboutUs = () => {
  return (
    <section className="container" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="glass-card" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Về Chúng Tôi</h1>
        <div style={{ lineHeight: '1.8', color: 'var(--text-muted)' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            Chào mừng bạn đến với <strong>Antigravity Dev</strong>. Chúng tôi là một nhóm các nhà phát triển và thiết kế đam mê việc tạo ra những trải nghiệm kỹ thuật số đột phá.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            Với triết lý thiết kế tập trung vào người dùng và công nghệ tiên tiến nhất, chúng tôi không chỉ xây dựng website, chúng tôi xây dựng tương lai. Mỗi dự án là một tác phẩm nghệ thuật, kết hợp giữa tính thẩm mỹ cao và hiệu suất tối ưu.
          </p>
          <h2 style={{ color: 'white', marginTop: '2.5rem', marginBottom: '1rem' }}>Tầm nhìn của chúng tôi</h2>
          <p>
            Trở thành đơn vị dẫn đầu trong việc định hình lại cách thế giới tương tác với công nghệ thông qua những giao diện thông minh, mượt mà và đầy cảm hứng.
          </p>
        </div>
        
        <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)' }}>
            <h3 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>50+</h3>
            <p style={{ fontSize: '0.9rem' }}>Dự án hoàn thành</p>
          </div>
          <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)' }}>
            <h3 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>99%</h3>
            <p style={{ fontSize: '0.9rem' }}>Khách hàng hài lòng</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
