import Back from "@/assets/images/orchid-back.jpg"
import { Link } from "expo-router"
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'

const end = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
      source = {Back}
      resizeMode="cover"
      style={styles.image}
      >
        <View style = {{ borderRadius: 20,borderColor:'white', borderWidth:2, overflow:'hidden'}}>
      <Text style={styles.text}>Thank You From U-Grow!</Text>
      <Text style={styles.lilText}>Thank you for choosing our fresh fruits and vegetables! We appreciate your support and look forward to welcoming you back.</Text>
</View>
<Link href="/menu" style={{marginHorizontal: 'auto'}} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.btnText}>Continue Shopping</Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  )
}

export default end

const styles = StyleSheet.create({
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingTop:10
  },
  image:{
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'center',
  },
  container:{
    flex: 1,
    flexDirection: 'column',
  },
  lilText:{
    fontSize:21,
    textAlign: 'center',
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingBottom:10
  },
  btnText:{
    color: 'white',//sets colour of the text applied
    fontSize: 16,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    justifyContent: 'center',
    //textDecorationLine: 'underline',
    marginTop: 10,
    padding: 4,
    color: 'white',
  },
  button:{
    height:60,
    borderRadius:20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 6,
    margin: 10,
    borderColor:'white', 
    borderWidth:2,
  },
})
