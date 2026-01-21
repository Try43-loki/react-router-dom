import { Route, createRoutesFromElements, createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/Home'
import LearnPage from './pages/Learn'
import CommunityPage from './pages/Community'
import RootLayout from './layout/RootLayout'
import BlogLayout from './layout/BlogLayout'
import BlogPopular from './pages/blogPages/BlogPopular'
import BlogsLatest from './pages/blogPages/BlogsLatest'
import NotFoundPage from './NotFoundPage'
import ReferenceLayout from './layout/ReferenceLayout'
import ReferencePage, { ReferenceDataLoader } from './pages/Reference'
import ReferenceDetailPage, { ReferenceDetailLoader } from './components/ReferenceComponents/ReferenceDetail'
function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path='/learn' element={<LearnPage />} />
        <Route path='/reference' element={<ReferenceLayout />}>
          < Route index element={<ReferencePage />} loader={ReferenceDataLoader} />
          < Route path=':id' element={<ReferenceDetailPage />} loader={ReferenceDetailLoader} />
        </Route>
        <Route path='/community' element={<CommunityPage />} />
        <Route path='/blogs' element={<BlogLayout />}>
          <Route path='latest' element={<BlogsLatest />} />
          <Route path='popular' element={<BlogPopular />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    )
  )

  return (
    <main>
      <RouterProvider router={router} />
    </main>
  )
}

export default App