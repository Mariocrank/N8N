import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMemo, useState } from 'react';

const DEFAULT_PROMPT = 'Necesito un viaje del Aeropuerto de Tijuana a Zona Rio';
const DEFAULT_WEBHOOK_URL = 'http://192.168.1.100:5678/webhook/ride-dispatch';

export default function App() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [webhookUrl, setWebhookUrl] = useState(DEFAULT_WEBHOOK_URL);
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const canSubmit = useMemo(() => prompt.trim().length > 0 && webhookUrl.trim().length > 0 && !isLoading, [prompt, webhookUrl, isLoading]);

  const requestRide = async () => {
    setIsLoading(true);
    setTrip(null);
    setError('');

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`La petición falló con código ${response.status}.`);
      }

      const data = await response.json();
      setTrip(data);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'No se pudo contactar el flujo de n8n.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.eyebrow}>Despacho Inteligente</Text>
          <Text style={styles.title}>Solicita un viaje desde Expo hacia n8n</Text>
          <Text style={styles.subtitle}>
            Envía una solicitud en lenguaje natural y recibe el conductor más cercano con tiempo estimado de llegada.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Webhook de n8n</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setWebhookUrl}
            placeholder="http://192.168.1.XX:5678/webhook/ride-dispatch"
            placeholderTextColor="#8f887e"
            style={styles.input}
            value={webhookUrl}
          />

          <Text style={styles.label}>Solicitud de viaje</Text>
          <TextInput
            multiline
            numberOfLines={4}
            onChangeText={setPrompt}
            placeholder="Describe el origen y destino"
            placeholderTextColor="#8f887e"
            style={[styles.input, styles.textArea]}
            textAlignVertical="top"
            value={prompt}
          />

          <TouchableOpacity
            activeOpacity={0.85}
            disabled={!canSubmit}
            onPress={requestRide}
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
          >
            {isLoading ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator color="#f6f0e8" />
                <Text style={styles.buttonText}>Procesando viaje...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Solicitar conductor</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.helper}>
            Si usas Expo Go en un teléfono físico, reemplaza la IP de ejemplo por la IP local de la computadora que corre n8n.
          </Text>
        </View>

        {error ? (
          <View style={[styles.card, styles.errorCard]}>
            <Text style={styles.errorTitle}>No se pudo completar la solicitud</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {trip ? (
          <View style={styles.card}>
            <Text style={styles.resultTitle}>Viaje confirmado</Text>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Conductor</Text>
              <Text style={styles.metricValue}>{trip.driverName}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Vehículo</Text>
              <Text style={styles.metricValue}>{trip.car}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Origen</Text>
              <Text style={styles.metricValue}>{trip.origin}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Destino</Text>
              <Text style={styles.metricValue}>{trip.destination}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Distancia</Text>
              <Text style={styles.metricValue}>{trip.distanceKm} km</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Llegada estimada</Text>
              <Text style={styles.metricValue}>{trip.etaMinutes} min</Text>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.resultTitle}>Antes de enviar</Text>
            <Text style={styles.placeholderText}>
              Aquí aparecerán el conductor asignado, el auto, la distancia y el tiempo estimado cuando el flujo responda.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2efe8',
  },
  container: {
    padding: 20,
    gap: 18,
  },
  heroCard: {
    padding: 24,
    borderRadius: 28,
    backgroundColor: '#233d4d',
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: '#f7c59f',
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
    color: '#fff7ef',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: '#d8e3ea',
  },
  card: {
    backgroundColor: '#fffaf3',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#eadfce',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3c2f2f',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f6efe5',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddcfbc',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#2e2620',
    marginBottom: 14,
  },
  textArea: {
    minHeight: 110,
  },
  button: {
    backgroundColor: '#fe7f2d',
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#fff9f1',
    fontSize: 16,
    fontWeight: '700',
  },
  helper: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 19,
    color: '#6f6357',
  },
  errorCard: {
    backgroundColor: '#fff1ef',
    borderColor: '#efc0b7',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#8f2d19',
    marginBottom: 6,
  },
  errorText: {
    color: '#8f2d19',
    lineHeight: 21,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#22333b',
    marginBottom: 14,
  },
  placeholderText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5f574e',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#efe4d3',
  },
  metricLabel: {
    fontSize: 14,
    color: '#715d48',
    flex: 1,
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2b2d42',
    flex: 1,
    textAlign: 'right',
  },
});

