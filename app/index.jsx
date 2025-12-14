import Back from "@/assets/images/orchid-back.jpg"
import { Link } from 'expo-router'
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'
//import allow you to add and work with diffrent native components within react 

const home = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={Back}
        resizeMode = "cover"
        style = {styles.image}
      >
        <View style ={{borderRadius: 20,borderColor:'white', borderWidth:2, overflow: 'hidden'}}>
      <Text style={styles.text}>U-Grow</Text>
      </View>
        <Link href="/about" style={{marginHorizontal: 'auto'}} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.btnText}>About</Text>
          </Pressable>
        </Link>
        <Link href="/menu" style={{marginHorizontal: 'auto'}} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.btnText}>Shop</Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  )
}

export default home

let styles = StyleSheet.create({
  container : {
    flex: 1,
    flexDirection: 'column',
  },
  text:{
    textAlignVertical:'bottom',
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    //marginBottom:20,
  },
  image:{
    width: '100%',
    height: '100%',
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  link:{
    color: 'white',//sets colour of the text applied
    fontSize: 21,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    textDecorationLine: 'underline',
    marginTop: 10,
    padding: 4,
    color: 'white',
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
    borderWidth:2
  },
})