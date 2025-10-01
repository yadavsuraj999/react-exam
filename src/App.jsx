import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './page/Login'
import Header from './components/Header'
import Addblog from './page/Addblog'

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/header" element={<Header />} />
        <Route path="/add-blog" element={<Addblog />} />
      </Routes>
    </BrowserRouter>
  )
}
