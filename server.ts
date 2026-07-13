import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// File-based persistence for cross-device synchronization
const SYNC_FILE_PATH = path.join(process.cwd(), 'sync-store.json');

// Helper to load current sync store from disk
function loadSyncStore(): Record<string, any> {
  try {
    if (fs.existsSync(SYNC_FILE_PATH)) {
      const data = fs.readFileSync(SYNC_FILE_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Lỗi khi đọc file sync-store:', error);
  }
  return {};
}

// Helper to save sync store to disk
function saveSyncStore(store: Record<string, any>) {
  try {
    fs.writeFileSync(SYNC_FILE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch (error) {
    console.error('Lỗi khi ghi file sync-store:', error);
  }
}

// API endpoint to save/update learning progress
app.post('/api/sync/save', (req, res) => {
  try {
    const { syncCode, progress } = req.body;
    
    if (!progress) {
      return res.status(400).json({ success: false, error: 'Dữ liệu tiến trình trống' });
    }

    const store = loadSyncStore();
    let codeToUse = syncCode ? syncCode.toUpperCase().trim() : '';

    // Generate a new code if not provided or doesn't exist
    if (!codeToUse) {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let attempts = 0;
      do {
        codeToUse = '';
        for (let i = 0; i < 6; i++) {
          codeToUse += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        attempts++;
      } while (store[codeToUse] && attempts < 100);
    }

    // Save/update progress
    store[codeToUse] = {
      progress,
      updatedAt: new Date().toISOString()
    };

    saveSyncStore(store);

    console.log(`[Sync] Đã đồng bộ thành công cho mã: ${codeToUse}`);
    res.json({ success: true, syncCode: codeToUse, updatedAt: store[codeToUse].updatedAt });
  } catch (error: any) {
    console.error('Lỗi save sync:', error);
    res.status(500).json({ success: false, error: error.message || 'Lỗi server nội bộ' });
  }
});

// API endpoint to load learning progress via sync code
app.get('/api/sync/load/:code', (req, res) => {
  try {
    const code = req.params.code.toUpperCase().trim();
    const store = loadSyncStore();

    if (!store[code]) {
      return res.status(404).json({ success: false, error: 'Không tìm thấy mã đồng bộ này. Vui lòng kiểm tra lại!' });
    }

    res.json({
      success: true,
      syncCode: code,
      progress: store[code].progress,
      updatedAt: store[code].updatedAt
    });
  } catch (error: any) {
    console.error('Lỗi load sync:', error);
    res.status(500).json({ success: false, error: error.message || 'Lỗi server nội bộ' });
  }
});

// Setup Vite integration
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Đang chạy Vite ở chế độ phát triển (Development Mode)');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Đang chạy server ở chế độ sản xuất (Production Mode)');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server của bạn đang chạy tại địa chỉ http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error('Khởi động server thất bại:', err);
});
