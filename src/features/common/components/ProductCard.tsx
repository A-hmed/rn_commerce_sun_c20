import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {appColors} from "@/core/AppColors.ts";

import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {addToCartThunk, selectProductCount, updateProductInCartThunk} from "@/features/cart/cart_slice/CartSlice.ts";
import QuantityControl from "@/features/common/components/QuantityControl.tsx";

export const productCardSize = {
    width: 190,
    imageHeight: 150,
    titleHeight: 40,
    priceHeight: 20,
    footerHeight: 44,
    gap: 8,
};

export default function ProductCard({product}: { product: Product }) {
    const {price, priceAfterDiscount} = product;
    const hasDiscount = priceAfterDiscount !== undefined && priceAfterDiscount < price;

    return (<View style={styles.productCard}>
        <Image source={{uri: product.imageCover}} style={styles.productImage} resizeMode="contain"/>
        {hasDiscount && <View style={styles.discountBadge}>
            <Text style={appTextStyles.whiteMedium12}>-{Math.round((1 - priceAfterDiscount / price) * 100)}%</Text>
        </View>}
        <Image style={styles.icWishList} source={require("@assets/ic_wishlist.png")}/>
        <View style={styles.body}>
            <Text numberOfLines={2} style={[appTextStyles.darkBlueNormal14, styles.title]}>{product.title}</Text>
            <View style={styles.priceRow}>
                <Text numberOfLines={1} style={appTextStyles.darkBlueNormal14}>
                    EGP {hasDiscount ? priceAfterDiscount : price}
                </Text>
                {hasDiscount && <Text numberOfLines={1} style={[appTextStyles.darkBlueNormal12, styles.oldPrice]}>
                    {price} EGP
                </Text>}
            </View>
            <View style={styles.footer}>
                <View style={styles.rating}>
                    <Image source={require("@assets/ic_star.png")}/>
                    <Text style={appTextStyles.darkBlueNormal12}>{product.ratingsAverage}</Text>
                </View>
                <AddToCartButton product={product}/>
            </View>
        </View>
    </View>)
}

function AddToCartButton({product}: { product: Product }) {
    let count = useAppSelector(state =>
        selectProductCount(state, product.id)
    )
    let isLoading = useAppSelector(state => state.cart.updatingIds[product.id])
    let dispatch = useAppDispatch();


    if (count === 0) {
        if(isLoading){
            return <ActivityIndicator/>
        }
        return (
            <Pressable onPress={() => {
                dispatch(addToCartThunk(product))
            }}>
                <Image source={require("@assets/ic_plus_circle.png")}/>
            </Pressable>
        )
    } else {
        return (<QuantityControl
            loading={isLoading}
            count={count} onIncrease={() => {
            dispatch(updateProductInCartThunk({count: `${count + 1}`, productId: product.id}))
        }} onDecrease={() => {
            dispatch(updateProductInCartThunk({count: `${count - 1}`, productId: product.id}))
        }}/>)
    }

}

const styles = StyleSheet.create({
    productCard: {
        width: productCardSize.width,
        margin: 12,
        borderColor: appColors.lightBlue,
        borderWidth: 1,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: appColors.white,
    },
    productImage: {
        width: '100%',
        height: productCardSize.imageHeight,
        backgroundColor: appColors.white,
    },
    discountBadge: {
        position: 'absolute',
        left: 8,
        top: 8,
        backgroundColor: appColors.red,
        borderRadius: 8,
        paddingHorizontal: 6,
        paddingVertical: 2,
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
    body: {
        padding: 8,
        gap: productCardSize.gap,
    },
    title: {
        height: productCardSize.titleHeight,
        lineHeight: productCardSize.titleHeight / 2,
    },
    priceRow: {
        height: productCardSize.priceHeight,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    oldPrice: {textDecorationLine: 'line-through'},
    footer: {
        height: productCardSize.footerHeight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
})
