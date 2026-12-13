import { useEffect, useState } from 'react';
import { Button, Tabs } from '@cloudflare/kumo';
import '@cloudflare/kumo/styles/standalone';
import Students from './Students.jsx';
import Exams from './Exams.jsx';
import Cham from './Cham.jsx';
import { emit, getUser } from './lib.jsx';
import { startSync } from './sync.js';

const box = { maxWidth: 960, margin: '0 auto', padding: 12, display: 'grid', gap: 12 };

export default function App() {
  const [user, setUser] = useState(getUser);
  const [page, setPage] = useState('hs');
  const [status, setStatus] = useState('');
  const [sync, setSync] = useState(null);

  useEffect(() => {
    window.onLogin = (u) => { sessionStorage.setItem('u', JSON.stringify(u)); setUser(u); };
  }, []);
  useEffect(() => {
    if (!user) return undefined;
    const s = startSync(user.email, setStatus, emit);
    setSync(s);
    return () => s.stop();
  }, [user]);

  if (!user) {
    return (
      <div style={{ ...box, textAlign: 'center', paddingTop: '30vh' }}>
        <h2>Chấm Bài</h2>
        <div><Button variant="primary" onClick={() => window.Android && window.Android.login()}>Đăng nhập bằng Google</Button></div>
      </div>
    );
  }

  return (
    <div style={box}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>{user.name}<br /><small>Đồng bộ Drive: {status}</small></span>
        <span style={{ display: 'flex', gap: 6 }}>
          <Button variant="secondary" size="sm" onClick={() => sync && sync.sync()}>Đồng bộ ngay</Button>
        </span>
      </div>
      <Tabs
        tabs={[{ value: 'hs', label: 'HỌC SINH' }, { value: 'bk', label: 'BÀI KIỂM TRA' }, { value: 'cham', label: 'CHẤM' }]}
        value={page}
        onValueChange={setPage}
      />
      {page === 'hs' && <Students email={user.email} />}
      {page === 'bk' && <Exams email={user.email} />}
      {page === 'cham' && <Cham email={user.email} />}
    </div>
  );
}
