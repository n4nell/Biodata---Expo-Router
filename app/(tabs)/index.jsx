import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { router } from 'expo-router';

export default function Home() {
  const MenuButton = ({ title, page }) => (
    <TouchableOpacity
      style={styles.btn}
      onPress={() => router.push(`/${page}`)}
      activeOpacity={0.8}
    >
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../assets/foto.jpg')}
          style={styles.image}
        />

        <Text style={styles.title}>MY BIO</Text>
        <Text style={styles.subtitle}>Khairin Naila R.A • XI RPL</Text>

        <MenuButton title="Contact" page="kontak" />
        <MenuButton title="Address" page="alamat" />
        <MenuButton title="Hobby" page="hobi" />
        <MenuButton title="Birthday" page="lahir" />
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#30427e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#def5ff',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    elevation: 6,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 22,
  },

  btn: {
    width: '100%',
    backgroundColor: '#ffa7d7',
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 12,
  },

  txt: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});