import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');

  const handlePress = (value) => {
    if (value === 'C') {
      setDisplay('0');
    } else if (value === '=') {
      try {
        // eslint-disable-next-line no-eval
        setDisplay(eval(display).toString());
      } catch (e) {
        setDisplay('Error');
      }
    } else {
      setDisplay(display === '0' || display === 'Error' ? value : display + value);
    }
  };

  const buttons = [
    ['C', '/', '*', '-'],
    ['7', '8', '9', '+'],
    ['4', '5', '6', '='],
    ['1', '2', '3', '0'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rIdx) => (
          <View key={rIdx} style={styles.row}>
            {row.map((char) => (
              <TouchableOpacity 
                key={char} 
                style={[styles.button, (char === '=' || char === 'C') ? styles.actionBtn : styles.numBtn]} 
                onPress={() => handlePress(char)}
              >
                <Text style={styles.btnText}>{char}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', justifyContent: 'flex-end' },
  displayContainer: { padding: 20, justifyContent: 'flex-end', alignItems: 'flex-end', backgroundColor: '#fff', minHeight: 160 },
  displayText: { fontSize: 50, color: '#002f6c' },
  buttonsContainer: { padding: 10, backgroundColor: '#002f6c' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  button: { flex: 1, margin: 5, height: 70, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  numBtn: { backgroundColor: '#ffffff' },
  actionBtn: { backgroundColor: '#00bcd4' },
  btnText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
});