import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function Hobi(){
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
      >
        <Text>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>My Hobby</Text>
      <Text style={styles.text}>Tidur, Makan</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#F5F7FA',
    padding:20
  },

  title:{
    fontSize:28,
    fontWeight:'bold',
    marginBottom:20
  },

  text:{
    fontSize:20,
    textAlign:'center'
  },

  backBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#E5E7EB',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
});