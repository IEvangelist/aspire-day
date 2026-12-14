import { BrowserRouter, Route, Routes } from 'react-router'

import { Layout } from '@/components/site/layout'
import { CodeOfConduct } from '@/pages/code-of-conduct'
import { EventPage } from '@/pages/event'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <Routes>
          <Route path="/" element={<EventPage />} />
          <Route path="/code-of-conduct" element={<CodeOfConduct />} />
          <Route path="/:slug" element={<EventPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
