import Navbar from "./components/navbar.component";
import { Route, Routes } from "react-router-dom";
import UserAuthForm from "./pages/userAuthForm.page";
import BlogListPage from "./pages/blog-list.page";
import BlogEditor from "./components/blog-editor.component";
import BlogPage from "./pages/blog.page";
import ManageBlogsPage from "./pages/manage-blogs.page";
import Layout from "./components/layout.component";
const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<BlogListPage />} />
                <Route path="editor" element={<BlogEditor />} />
                <Route path="blog/:id" element={<BlogPage />} />
                <Route path="manage" element={<ManageBlogsPage />} />
                <Route path="signin" element={<UserAuthForm type="sign-in" />} />
                <Route path="signup" element={<UserAuthForm type="sign-up" />} />
            </Route>
        </Routes>
    )
}

export default App;