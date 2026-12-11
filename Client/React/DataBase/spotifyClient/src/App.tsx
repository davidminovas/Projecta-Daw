import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css'
import Play from './Pages/Authenticated/Play';
import Header from './Components/PageEstrocture/Header/header';
import { useState } from 'react';
import { users } from './Data/user/user';
import Menu from './Components/PageEstrocture/menu/Menu';
import type { User } from './Model/User';
import Song from './Pages/admin/Song';
import ArtistView from './Pages/admin/Artist';
import AlbumView from './Pages/admin/Album';
import PlayListAdmin from './Pages/admin/PlayListAdmin';
import HistoryAdmin from './Pages/admin/HistoryAdmin';
import UsersAdmin from './Pages/admin/UsersAdmin';
import Profile from './Pages/Authenticated/Profile';






function App() {
  const user: User = users[Math.floor(Math.random() * users.length)];
  const [now, setNow] = useState(() => new Date());
  const data = now.toLocaleString('ca-ES');


  return (

    <BrowserRouter>
      <Header
        userName={user.name}
        date={data}
        onRefreshDate={() => setNow(new Date())}

      />
      <Menu />
      <Routes>
        <Route path="/Play" element={<Play />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Song" element={<Song />} />
        <Route path="/Artist" element={<ArtistView />} />
        <Route path="/Album" element={<AlbumView />} />
        <Route path="/PlayListAdmin" element={<PlayListAdmin />} />
        <Route path="/HistoryAdmin" element={<HistoryAdmin />} />
        <Route path="/UsersAdmin" element={<UsersAdmin />} />
      </Routes>
    </BrowserRouter>
  )

}

export default App;


