import { BrowserRouter, Route, Routes } from 'react-router'

import { Layout } from '@/components/site/layout'
import { nextEvent } from '@/data/events'
import { EventPage } from '@/pages/event'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <Routes>
          <Route path="/" element={<EventPage slug={nextEvent?.slug} />} />
          <Route path="/:slug" element={<EventPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
