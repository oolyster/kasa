import React from "react"
import './index.scss'
import { Layout } from './components/layout/Layout';
import { AppRouter } from "./router/AppRouter";

export const App:React.FC = () => {
  return (
    <Layout>
      <AppRouter />
    </Layout>
  )
}
