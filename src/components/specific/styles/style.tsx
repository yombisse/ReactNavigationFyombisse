import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
// stle du formulaire de connexion
    icon:{
        position: 'absolute',
        right: 10,
        bottom: 15
    },
    iconLeft:{
        position: 'absolute',
        left: 0,
        bottom: 0,
        borderTopLeftRadius: 10,
        borderBottomLeftRadius: 10,
        backgroundColor: '#cbe5ffff',
        padding: 13
    },
    title:{
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 10,
        alignSelf: 'center',
        
    },
    message:{
        fontSize: 18,
        color: 'green',
        marginBottom: 10
    },

    error:{
        fontSize: 18,
        color: 'red',
        marginBottom: 10
    },

    containerForm:{
        borderWidth: 2,
        width: '80%',
        gap:20,
        paddingVertical:30,
        paddingHorizontal:30,
        borderRadius: 10,
        marginBottom: 10,
        borderColor: 'blue'
        
    },
    containerFormName:{
        position: 'relative'
    },

    titl:{
        fontSize: 20,
        fontWeight: 'semibold',
        marginBottom:5
    },

    input:{
        borderWidth:1,
        width: '100%',
        fontSize: 20,
        fontWeight: 'semibold',
        borderColor: 'gray',
        borderRadius: 10,
        paddingLeft: 50,
        paddingRight: 34,
        
    },

    button:{
        backgroundColor: '#28A745',
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
    },

    buttonTilte:{
        fontSize: 18,
        color:'white',
        fontWeight: 'bold'
    },
// style des statistiques
    mainContainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    },
    titleMain: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white'
  },

  Stattitle: {
    backgroundColor: '#28A745',
    paddingVertical: 10,
    borderRadius: 10,
    width: '70%',
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  
// style de la page d'accueil
  container: {
    flex: 1,
    padding: 20,
    position: 'relative'
  },

  loading:{
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  welcome:{
    fontStyle: 'italic',
    color: 'gray',
    fontSize: 20,
    marginBottom: 15,
    textAlign: 'center'
  },

  vide:{
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
    fontStyle: 'italic',
    color: 'gray',
    fontSize: 18,
    textAlign: 'center'
  },

   HomemainContainer:{
     marginBottom: 25,
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
    
   }, 

//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center'
//   },
//   titleMain: {
//     fontSize: 24,
//     textAlign: 'center',
//     fontStyle: 'italic',
//     color: 'white'
//   },
//   button: {
//     padding: 12,
//     backgroundColor: '#28A745',
//     width:50,
//     borderRadius: 5,
//     alignItems: 'center'
//   },
  buttonText: {
    color: '#fff',
    fontSize: 16
  },
 
  cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        marginHorizontal: 10,
        marginVertical: 6,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: 70,
    },
    photo: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#4a90e2',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    nameContainer: {
        marginBottom: 4,
    },
    nameText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    ageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f7ff',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    ageLabel: {
        fontSize: 12,
        color: '#4a90e2',
        fontWeight: '500',
    },
    ageValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#2c3e50',
    },
    deleteButton: {
        backgroundColor: '#f70000ff',
        padding: 6,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    deleteIcon: {
        fontSize: 16,
    },
    
    
    
    photoProfile:{
        marginTop: 20,
        width: 300, 
        height: 300, 
        borderRadius: 150, 
        borderWidth: 3, 
        borderColor: 'black'
    },
  
})


    

