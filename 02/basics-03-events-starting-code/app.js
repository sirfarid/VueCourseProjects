const app = Vue.createApp({
  data() {
    return {
      counter: 0,
      name: "",
      lastName: "",
      //confirmedName: "",
      //fullname: "",
    };
  },
  watch: {
    counter(newValue, oldValue) {
      const that = this;
      setTimeout(function () {
        if (newValue > 50) {
          that.counter = 0;
        }
      }, 1000);
    },
    /*name(newValue, oldValue) {
      if (newValue === "") {
        this.fullname = "";
      } else {
        this.fullname = newValue + " " + this.lastName;
      }
    },
    lastName(newValue, oldValue) {
      if (newValue === "") {
        this.fullname = "";
      } else {
        this.fullname = this.name + " " + newValue;
      }
    },*/
  },
  computed: {
    fullname() {
      console.log("Running...");
      if (this.name === "" || this.lastName === "") {
        return "";
      }
      return this.name + " " + this.lastName;
    },
  },
  methods: {
    outputFullname() {
      console.log("Running...");
      if (this.name === "") {
        return "";
      }
      return this.name + " Farid";
    },
    setName(event, lastName) {
      this.name = event.target.value /*+ " " + lastName*/;
    },
    add(val) {
      this.counter += val;
    },
    reduce(val) {
      this.counter -= val;
    },
    resetInput() {
      this.name = "";
    },
  },
});

app.mount("#events");
