import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { analyzeProjectPhoto } from '../../services/aiService';
import { supabase } from '../../lib/supabase';

export default function BuildRightApp() {
  const [image, setImage] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<any>(null);

  const startCapture = async () => {
    let result = await ImagePicker.launchCameraAsync({ base64: true, quality: 0.5 });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      const aiData = await analyzeProjectPhoto(result.assets[0].base64!);
      setEstimate(aiData);
    }
  };

  const saveToCloud = async () => {
    const { error } = await supabase.from('projects').insert({
      name: estimate.projectType,
      total_estimate: estimate.total,
    });
    if (!error) alert("Saved to Contractor Dashboard!");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>BuildRight AI</Text>
      
      <TouchableOpacity style={styles.cameraBox} onPress={startCapture}>
        {image ? <Image source={{ uri: image }} style={styles.preview} /> : <Text>📷 Snap Room Photo</Text>}
      </TouchableOpacity>

      {estimate && (
        <View style={styles.resultCard}>
          <Text style={styles.title}>{estimate.projectType}</Text>
          <Text>Measurements: {estimate.measurements}</Text>
          <TouchableOpacity style={styles.saveBtn} onPress={saveToCloud}>
            <Text style={{color: '#fff'}}>Save Estimate</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7', padding: 20 },
  header: { fontSize: 32, fontWeight: 'bold', marginTop: 50, marginBottom: 20 },
  cameraBox: { height: 300, backgroundColor: '#fff', borderRadius: 20, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  preview: { width: '100%', height: '100%' },
  resultCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20, marginTop: 20 },
  title: { fontSize: 20, fontWeight: 'bold' },
  saveBtn: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginTop: 15, alignItems: 'center' }
});
