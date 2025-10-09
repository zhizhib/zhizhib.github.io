const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const port = 3000;

// 连接 SQLite 数据库（会在项目根目录生成 blog.db 文件）
const db = new sqlite3.Database('blog.db', (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
  } else {
    console.log('已连接到 SQLite 数据库');
    // 初始化文章表（如果不存在）
    db.run(`CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      category TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// 中间件：解析 JSON 请求体、静态文件目录
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // 前端文件放在 public 文件夹

// API 接口：获取所有文章
app.get('/api/articles', (req, res) => {
  db.all(`SELECT id, title, category, DATE(created_at) as date FROM articles ORDER BY created_at DESC`, 
  (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// API 接口：获取单篇文章详情
app.get('/api/articles/:id', (req, res) => {
  const id = req.params.id;
  db.get(`SELECT * FROM articles WHERE id = ?`, [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (row) {
      res.json(row);
    } else {
      res.status(404).json({ error: '文章不存在' });
    }
  });
});

// API 接口：发布新文章
app.post('/api/articles', (req, res) => {
  const { title, content, category } = req.body;
  db.run(`INSERT INTO articles (title, content, category) VALUES (?, ?, ?)`,
    [title, content, category],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: '文章发布成功' });
      }
    }
  );
});

// API 接口：更新文章
app.put('/api/articles/:id', (req, res) => {
  const id = req.params.id;
  const { title, content, category } = req.body;
  db.run(`UPDATE articles SET title = ?, content = ?, category = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [title, content, category, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes > 0) {
        res.json({ message: '文章更新成功' });
      } else {
        res.status(404).json({ error: '文章不存在' });
      }
    }
  );
});

// API 接口：删除文章
app.delete('/api/articles/:id', (req, res) => {
  const id = req.params.id;
  db.run(`DELETE FROM articles WHERE id = ?`, [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes > 0) {
      res.json({ message: '文章删除成功' });
    } else {
      res.status(404).json({ error: '文章不存在' });
    }
  });
});

// 启动服务器
app.listen(port, () => {
  console.log(`服务器运行中：http://localhost:${port}`);
  console.log(`文章管理页面：http://localhost:${port}/article.html`);
});