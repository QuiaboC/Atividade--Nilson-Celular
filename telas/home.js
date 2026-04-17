import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home(){
    return(
        <View style={{flex: 1}}>
                <View style={style.Titulo}>
                    <Text style={{color: "#fff", fontWeight: "700", fontSize: 30}}>Conversor de</Text>
                    <Text style={{color: "#fff", fontWeight: "700", marginBottom: 14, fontSize: 30}}>moedas Pro</Text>
                </View>
                <View style={style.Titulo2}>
                    <Text style={{color: "#2d3cc7", fontWeight: "700", fontSize: 25}}>Cotação atual</Text>
                    <Text style={{fontSize: 12}}>útlima atualização: papappaapap</Text>
                </View>

            <View style={style.TabelaItem}>
                <View style={style.Item}>
                    <View style={{flexDirection: "row", gap: 5, alignItems: "center"}}>
                        <Image 
                        style={style.bandeira}
                    source={{
          uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
        }}/>    
                        <View style= {{}}>
                            <Text style={{color: "#2d3cc7"}}>USD / BRL</Text>
                            <Text>1 Dolar Americano</Text>
                        </View>
                    </View>
                    
                    <View style={{alignItems: "flex-end"}}>
                        <Text style={{fontWeight: "600", fontSize: 20}}>R$ 4.95</Text>
                        <Text style={{color: "green"}}>18.99</Text>
                    </View>
                </View>
            </View>

            <View style={style.buttonAtu}>
                <TouchableOpacity style={{ color: "#fff", fontWeight: "500"}}>Atualizar moeda</TouchableOpacity>
            </View>
            
            <View>
                <Text>Moeda</Text>
                <Text>Moeda</Text>
                <Text>Moeda</Text>
                <Text>Moeda</Text>
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    Titulo: {
        backgroundColor: "#5069a0",
        flexDirection:"column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 70,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
    },
    Titulo2: {
        alignItems: "center",
        marginTop: 10,
        padding: 10,
        marginHorizontal: 20,
        borderWidth: 1,
        borderRadius: 10,
    },
    TabelaItem: {
        alignItems: "center",

    },
    Item: {
        width: 360,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        margin: 10,
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 5
    },
    bandeira: {
        padding: 30,
        borderRadius: 50,
    },
    buttonAtu: {
        borderRadius: 10,
        marginHorizontal: 20,
        padding: 12,
        alignItems: "center",
        backgroundColor: "#2c910d",

    }
});