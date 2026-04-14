import { makeAutoObservable } from "mobx";

class FeedStore {
  isRefreshing = false;

  constructor() {
    makeAutoObservable(this);
  }

  setRefreshing(value: boolean) {
    this.isRefreshing = value;
  }
}

export const feedStore = new FeedStore();
