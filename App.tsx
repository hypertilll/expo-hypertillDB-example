import { DatabaseProvider } from '@hypertill/db/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookReaderDemo } from './src/BookReaderDemo';
import { database } from './src/db';

export default function App() {
  return (
    <SafeAreaProvider>
      <DatabaseProvider database={database}>
        <BookReaderDemo />
      </DatabaseProvider>
    </SafeAreaProvider>
  );
}
