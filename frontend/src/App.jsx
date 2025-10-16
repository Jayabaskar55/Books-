import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import About from "./pages/About";
import SearchBooks from "./pages/SearchBooks";

import Contact from "./pages/Contact";
import { Toaster } from "react-hot-toast";
import "./app.css";
import UsersList from "./pages/UsersList";
import AddBook from "./pages/AddBook";
import AdminMessages from "./pages/AdminMessages";
import UserMessages from "./pages/UserMessages";




function App() {
  return (
    <BrowserRouter>
      <div className=" w-full bg-gray-900 text-white">
        <Toaster position="top-center" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

         
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="home" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="search" element={<SearchBooks />} />
            <Route path="messages" element={<AdminMessages />} />
              <Route path="messages" element={<UserMessages />} />
            <Route path="contact" element={<Contact />} />
            <Route path="users" element={<UsersList />} />
            <Route path="add-books" element={<AddBook />} />


          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
