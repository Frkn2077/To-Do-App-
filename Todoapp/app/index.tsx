import { Redirect } from 'expo-router';
export default function Index() {
  // Uygulama açıldığında doğrudan welcome sayfasına yönlendir
  return <Redirect href="/welcome" />;
}
