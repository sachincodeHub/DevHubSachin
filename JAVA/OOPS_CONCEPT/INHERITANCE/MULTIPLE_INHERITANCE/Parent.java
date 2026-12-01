package JAVA.OOPS_CONCEPT.INHERITANCE.MULTIPLE_INHERITANCE;

public class Parent {
    void ShowA() {
        System.out.println("class A");
    }
}

class B extends Parent {
      void showB() {
        System.out.println("Class B");
    }
}

class C extends B {
    void showC() {
        System.out.println("Class C");
    }
    public static void main(String[] args) {
        C obj = new C();
        obj.ShowA();
        obj.showB();
        obj.showC();
    }
}