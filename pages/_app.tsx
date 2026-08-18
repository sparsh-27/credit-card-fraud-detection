import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Credit Card Fraud Detection System | AI Risk Analytics Dashboard</title>
        <meta name="description" content="Production-grade Machine Learning Fraud Detection System trained on 284K+ transactions with SMOTE + XGBoost, SHAP interpretability, and real-time risk gauges." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
