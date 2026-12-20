import {ActivityIndicator, FlatList, Image, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {appColors} from "@/core/AppColors.ts";
import {useEffect, useState} from "react";
import {getProducts} from "@/features/commerce/api/HomeApis.ts";


export default function ProductsSection() {
    const [products, setCategories] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setLoading(true);
        getProducts()
            .then((loadedProducts) => {
                setCategories(loadedProducts)
            }).catch(error => {
            ///SHow error
        }).finally(() => {
            setLoading(false)
        });
    }, [])

    return (
        <View style={styles.containerScreen}>
            <Text style={appTextStyles.darkBlueMedium18}>Top selling</Text>


            {loading ? <ActivityIndicator/> : <FlatList data={products}
                                                        renderItem={
                                                            ({item}) => <ProductCard product={item}/>
                                                        }
                                                        keyExtractor={(item, index) => index.toString()}
                                                        horizontal={true}
                                                        showsHorizontalScrollIndicator={false}/>}
        </View>
    )
}

function ProductCard({product}: { product: Product }) {
    return (<View style={styles.productCard}>
        <Image source={{uri: product.imageCover}} style={styles.productImage}/>
        <Image style={styles.icWishList} source={require("@assets/ic_wishlist.png")}/>
        <View style={{padding: 8}}>
            <Text numberOfLines={2} style={{...appTextStyles.darkBlueNormal14, maxWidth: 175}}>{product.title}</Text>
            <View style={{height: 8}}/>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text style={appTextStyles.darkBlueNormal14}>EGP {product.priceAfterDiscount ?? product.price}</Text>
                <View style={{width: 16}}/>
                {product.priceAfterDiscount && <Text style={{
                    ...appTextStyles.darkBlueNormal12,
                    textDecorationLine: 'line-through'
                }}>{product.price} EGP</Text>}
            </View>
            <View style={{height: 8}}/>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                <Text>Review({product.ratingsAverage}) ⭐</Text>
                <Image source={require("@assets/ic_plus_circle.png")}/>
            </View>
        </View>

    </View>)
}

const styles = StyleSheet.create({
    containerScreen: {
        paddingHorizontal: 16,
    },
    icWishList: {
        width: 30,
        height: 30,
        backgroundColor: appColors.white,
        position: 'absolute',
        tintColor: appColors.blue,
        borderRadius: 15,
        right: 8,
        top: 8
    },
    productCard: {
        margin: 12,
        borderColor: "#0041824D",
        borderWidth: 1,
        borderRadius: 16,
    },
    productImage: {
        height: 130,
        width: 190,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,

    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})


// <View arg1 = {} arg2 ={} />