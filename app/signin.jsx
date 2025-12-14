import Back from "@/assets/images/orchid-back.jpg";
import { Link, router } from 'expo-router';
import { useState } from "react";
import { Alert, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { verify } from "../constants/providers";
//import allow you to add and work with diffrent native components within react 

const signin = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

// Function to show simple error alerts
    const showAlert = (message) => {
        Alert.alert("Registration Error", message, [{ text: "OK" }]);
    };


  const handleConfirm = (name, email) => {
        // Here you would typically:
        // 1. Validate the inputs (check formats, password strength)
        // 2. Call an API to register the new user
        // 3. Handle success (navigate to '/menu' or '/login') or failure (show an error message)
        
        //console.log('Attempting registration with:', { name, email, password });
        
        if (name.trim() === "") {
            showAlert('Name is required.');
            return;
        }
        
         else if (email.trim() === "") {
            showAlert('Email is required.');
            return;
        }
        
        else if (password.trim() === "") {
            showAlert('Password is required.');
            return;
        }
        else{
        // Simulate database/API check
        const res = verify(name, email);
        console.log('Attempting sign-up Result: ' + res);

        if (res === false) {
            // Success Scenario
            Alert.alert(
                "Registration Successful!",
                "You have been successfully signed in.",
                [{ text: "OK", onPress: () => router.push('/menu') }]
            );
        } else {
            // Failure Scenario
            showAlert("Verification failed. This user may already exist or an internal error occurred.");
        }
        }
    };

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={Back}
        resizeMode = "cover"
        style = {styles.backimage}
      >
        <View style={{backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20,borderColor:'white', borderWidth:2}}>
        <View style = {styles.m1}>
              <Text style = {{fontSize: 32, color: 'white'}}>Signing In....</Text>
            </View>
<View>
            <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Name : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder="Enter Name"
        placeholderTextColor="gray"
        value={name}
        onChangeText={setName}
        />
      </View>
      <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Email : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder="Enter E-mail"
        placeholderTextColor="gray"
        value={email} 
        onChangeText={setEmail}
        />
      </View>
      <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Password : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder="Enter Password"
        placeholderTextColor="gray"
        value={password} // Use 'password' state
        onChangeText={setPassword}
        />
      </View>
      <Text style = {{fontSize: 18, color: 'white', marginHorizontal: 'auto'}}>Remembered you are registered?<Link href='/login' style = {{textDecorationLine: 'underline'}}> login</Link></Text>
</View>

 <View style ={styles.secCont}>
        <Link href="/about" style={{marginHorizontal: 'auto', backgroundColor: 'yellow'}} asChild>
                  <Pressable style={styles.buttonR}>
                    <Text style={styles.btnText}>Cancle</Text>
                  </Pressable>
                </Link>
                
                  <Pressable style={styles.button} onPress={() => handleConfirm(name, email,password)}>
                    <Text style={styles.btnText}>Confirm</Text>
                  </Pressable>
                
      </View>
      </View>
      </ImageBackground>
    </View>
  )
}

export default signin

let styles = StyleSheet.create({
  container : {
    flex: 1,
    flexDirection: 'column',
  },
  menuImage:{
    width: 100,
    height: 100,
    flex: 1,
    justifyContent: 'center',
  },
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    marginBottom:20,
  },
  backimage:{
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
    backgroundColor: 'rgba(28, 196, 13, 0.5)',
    padding: 6,
    margin: 10,
    marginHorizontal: 'auto',
  },
  buttonR:{
    height:60,
    borderRadius:20,
    backgroundColor: 'rgba(238, 10, 10, 0.5)',
    padding: 6,
    margin: 10,
  },
  secCont: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 10,
    width: '100%',
    maxWidth: 1024,
    marginHorizontal: 'auto',
    pointerEvents: 'auto'//,
    // borderWidth: 1,
    // borderColor:'white'
    },
    m1 : {
        margin: 20,
        overflow: "hidden",
        marginHorizontal: 'auto',
        fontSize: 100
    },
      input: {
    flex: 1,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    fontSize:18,
    minWidth:0,
    color: 'white',
    backgroundColor: 'black'
  },
  pptext: 
  {
    fontWeight: 'bold',
    color: 'white'
  }
})