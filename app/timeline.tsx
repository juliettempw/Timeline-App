import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TimelineScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>My Life Story</Text>

      <Text style={styles.sectionLabel}>Events</Text>

      <View style={styles.eventCard}>
        <Text style={styles.eventDate}>June 2010</Text>
        <Text style={styles.eventTitle}>Started high school</Text>
        <Text style={styles.eventNote}>A big day. Nervous but excited.</Text>
      </View>

      <View style={styles.eventCard}>
        <Text style={styles.eventDate}>September 2014</Text>
        <Text style={styles.eventTitle}>Moved to a new city</Text>
        <Text style={styles.eventNote}>Left home for the first time.</Text>
      </View>

      <View style={styles.eventCard}>
        <Text style={styles.eventDate}>March 2020</Text>
        <Text style={styles.eventTitle}>Everything changed</Text>
        <Text style={styles.eventNote}>The pandemic began.</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  backButton: {
    marginTop: 60,
    marginBottom: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#2563eb',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  eventCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  eventDate: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  eventNote: {
    fontSize: 14,
    color: '#666',
    marginTop: 6,
  },
});