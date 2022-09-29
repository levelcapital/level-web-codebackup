import '../styles/globals.scss';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

function Loading() {
  const router = useRouter();

  const [Loading, setLoading] = useState(false);
  useEffect(() => {
    router.events.on('routeChangeStart', () => setLoading(true));
    router.events.on('routeChangeComplete', () => setLoading(false));    
    router.events.on('routeChangeError', () => setLoading(false));
    return () => {
      router.events.off('routeChangeStart', () => setLoading(true));
      router.events.off('routeChangeComplete', () => setLoading(false));
      router.events.off('routeChangeError', () => setLoading(false));
    };
  }, [router.events]);
  
  return Loading && (<div className="lc-spinner-wrapper">
    <div className="spinner"></div></div>)
}  

export default function MyApp({ Component, pageProps }) {  
    const getLayout = Component.getLayout || ((page) => page)
  
    return getLayout(<><Loading /><Component {...pageProps} /></>)
  }
  
