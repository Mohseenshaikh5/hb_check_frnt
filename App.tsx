/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import NavigationPages from './src/pages/routing/navegetingPages';

function App() {
  const [email, setEmail] = useState("");
  console.log("email>>", email)


  return (

    <SafeAreaProvider>
      <PaperProvider>
        <NavigationPages />
      </PaperProvider>
    </SafeAreaProvider>
  );
}


export default App;
