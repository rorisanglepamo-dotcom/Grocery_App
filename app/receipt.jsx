import pp from '@/assets/images/defualt-pp-icon.jpg';
import Back from "@/assets/images/orchid-back.jpg";
import { Link } from 'expo-router';
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { GlobalFruits } from '../constants/providers';
import { val } from './menu';
//import allow you to add and work with diffrent native components within react
console.log('------what we passed through-------') 
console.log(val)
const mockItems = GlobalFruits

//filters 
const filteredItems = mockItems.filter(item => item.checked === true);
console.log(filteredItems)

const subtotal = filteredItems.reduce((sum, item) => sum + item.price, 0);

    const ReceiptItem = ({ title, price }) => (
    <View style={styles.receiptItem}>
        <Text style={styles.receiptItemTitle}>{title}</Text>
        <Text style={styles.receiptItemPrice}>R{(price).toFixed(2)}</Text>
    </View>
);

const receipt = () => {
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={Back}
        resizeMode = "cover"
        style = {styles.image}
        >
            <View style={{backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20,borderColor:'white', borderWidth:2}}>
                    <View style = {styles.m1}>
                                <Image
                                  source={pp}
                                  style= {styles.menuImage}
                                />
                              </View>
                              
      <View style = {styles.receipt}>
        <Text style={styles.receiptHeader}>--- Order Receipt ---</Text>

        <View style={styles.receiptBody}>
                        {/* Map through the mock items to display list */}
                            {filteredItems.map(item => (
                                <ReceiptItem 
                                    key={item.id} 
                                    title={item.title} 
                                    price={item.price} 
                                    qty={item.qty} 
                                />
                            ))}
                        <View style={styles.separator} />

                        <View style={styles.receiptTotalRow}>
                            <Text style={styles.receiptTotalLabel}>Total</Text>
                            <Text style={styles.receiptTotalValue}>R{subtotal.toFixed(2)}</Text>
                        </View>

                        <Text style={styles.receiptFooter}>
                        Thank you for your business! press confirm to submit your order ;)
                    </Text>
       </View>
        </View>
      <View style ={styles.secCont}>
        <Link href="/menu" style={{marginHorizontal: 'auto', backgroundColor: 'yellow'}} asChild>
                  <Pressable style={styles.buttonR}>
                    <Text style={styles.btnText}>Cancle</Text>
                  </Pressable>
                </Link>
                <Link href="/end" style={{marginHorizontal: 'auto', backgroundColor: 'green'}} asChild>
                  <Pressable style={styles.button}>
                    <Text style={styles.btnText}>Confirm</Text>
                  </Pressable>
                </Link>
      </View>
      </View>
      </ImageBackground>
    </View>
  )
}

export default receipt

let styles = StyleSheet.create({
  container : {
    flex: 1,
    flexDirection: 'column',
  },
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    marginBottom:20,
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
    color: 'black',
    height:60,
    borderRadius:20,
    backgroundColor: 'rgba(238, 236, 236, 0.5)',
    padding: 6,
    margin: 10,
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
    receipt: {
        backgroundColor: 'white',
        borderColor: 'black',
        borderWidth: 2,
        borderRadius:10,
        margin: 20,
    },
    receiptHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color: 'black',
    },
    separator: {
        height: 1,
        backgroundColor: '#ccc',
        marginVertical: 10,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: 'black',
        backgroundColor: 'transparent'
    },
    receiptBody: {
        marginBottom: 15,
    },
  menuImage:{
    width: 100,
    height: 100,
    flex: 1,
    justifyContent: 'center',
  }, 
  m1 : {
      backgroundColor: 'white',
        borderColor: 'white',
        borderWidth: 2,
        borderRadius:100,
        margin: 20,
        overflow: "hidden",
        width: 100,
        height:100,
        marginHorizontal: 'auto'
    }
})