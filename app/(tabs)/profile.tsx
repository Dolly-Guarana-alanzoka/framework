import { StyleSheet } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E8F4F8', dark: '#1D3D47' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="person.crop.circle"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.profileContainer}>
        <ThemedText type="title" style={styles.title}>Meu Perfil</ThemedText>
      </ThemedView>

      <ThemedView style={styles.infoContainer}>
        <ThemedText type="defaultSemiBold" style={styles.label}>Nome:</ThemedText>
        <ThemedText style={styles.value}>
          {user?.nome || 'Usuário não autenticado'}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.infoContainer}>
        <ThemedText type="defaultSemiBold" style={styles.label}>E-mail:</ThemedText>
        <ThemedText style={styles.value}>
          {user?.email || 'N/A'}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.buttonContainer}>
        <ThemedText 
          onPress={logout}
          style={styles.logoutButton}>
          Sair
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  profileContainer: {
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  label: {
    marginBottom: 8,
  },
  value: {
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    color: '#000',
  },
  buttonContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  logoutButton: {
    backgroundColor: '#ff6b6b',
    color: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    textAlign: 'center',
    overflow: 'hidden',
    fontSize: 16,
  },
});
