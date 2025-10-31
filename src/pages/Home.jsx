import React from "react";

function Home() {
  return (
    <div>
      <h2>Welcome to EduCare</h2>
      <p>
        EduCare adalah platform edukasi sederhana yang membantu pelajar mengembangkan skill, 
        menambah wawasan, dan belajar secara mandiri melalui artikel dan course gratis.
      </p>

      <div style={{
        marginTop: "25px",
        display: "flex",
        justifyContent: "space-around",
        textAlign: "center"
      }}>
        <div>
          <h3>📘 Free Courses</h3>
          <p>Belajar web development, desain, public speaking, dan banyak lagi.</p>
        </div>
        <div>
          <h3>📰 Articles</h3>
          <p>Dapatkan insight dan tips pengembangan diri yang relevan untuk pelajar.</p>
        </div>
        <div>
          <h3>🎯 Student Growth</h3>
          <p>Bangun karakter, mindset belajar, dan kompetensi masa depan.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
