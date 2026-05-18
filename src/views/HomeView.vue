<script setup>
import { ref } from "vue";
import PropertyCategories from "../components/home/PropertyCategories.vue";
import FeaturedListings from "../components/home/FeaturedListings.vue";
import PropertyCard from "../components/properties/PropertyCard.vue";
import Testimonial from "../components/home/Testimonial.vue";
import PopularPlaces from "../components/layout/PopularPlaces.vue";
import OurAgents from "../components/home/OurAgents.vue";
import Article from "../components/home/Article.vue";
import Andriod from "../components/home/Andriod.vue";
import Hero from "../components/home/Hero.vue";
</script>
<template>
  <div>
    <Hero />
    <PropertyCategories />
    <FeaturedListings />
    <PropertyCard />
    <Testimonial />
    <PopularPlaces />
    <OurAgents />
    <Article />
    <Andriod />
  </div>
</template>
